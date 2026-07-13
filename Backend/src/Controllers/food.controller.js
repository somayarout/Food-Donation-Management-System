import Food from "../Models/foodSchema.js";
import cloudinary from "../Utils/cloudinary.js";

// Create listing (Donor only)
export const createListing = async (req, res) => {
  try {
    const { foodName, quantity, location } = req.body;
    console.log(foodName, quantity, location);

    if (!foodName || !quantity) {
      return res.status(400).json({ error: "foodName, quantity, and expirationDate are required" });
    }
    let imgUrl = "";
    if (req.file) {
      console.log("Uploading image to Cloudinary...");
      const base64 = req.file.buffer.toString("base64");
      const dataUri = `data:${req.file.mimetype};base64,${base64}`;
      const uploadResult = await cloudinary.uploader.upload(dataUri, {
        folder: "FoodImages",
      });
      imgUrl = uploadResult.secure_url;
      console.log("Image uploaded to Cloudinary:", imgUrl);
    }

    let parsedLocation = location;
    if (typeof location === "string") {
      parsedLocation = JSON.parse(location);
    }

    const food = new Food({
      donor: req.user._id,
      foodName,
      quantity,
      imageUrl: imgUrl,
      location: parsedLocation,
    });

    await food.save();
    res.status(201).json(food);
  } catch (error) {
    console.error("CreateListing error:", error.message || error);
    res.status(500).json({ error: "Server error creating listing" });
  }
};


export const getAvailable = async (req, res) => {
  try {
    const { lat, lng } = req.query;
    if (!lat || !lng) {
      return res.status(400).json({ error: "Receiver location (lat, lng) is required" });
    }
    const maxDistance = 7000; // 7 km

    const foods = await Food.find({
      status: "available",
      location: {
        $near: {
          $geometry: { type: "Point", coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: maxDistance,
        },
      },
    })
      .sort({ createdAt: -1 })
      .populate("donor", "name email");
    res.status(200).json(foods);
  } catch (error) {
    console.error("GetAvailable error:", error.message || error);
    res.status(500).json({ error: "Server error fetching listings" });
  }
};

// Get donor’s own listings (Donor only)
export const getMyListings = async (req, res) => {
  try {
    const listings = await Food.find({ donor: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(listings);
  } catch (error) {
    console.error("GetMyListings error:", error.message || error);
    res.status(500).json({ error: "Server error fetching your listings" });
  }
};

// Receiver books a food (Receiver only)
export const bookFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ error: "Food not found" });
    if (food.status !== "available") return res.status(400).json({ error: "Food not available" });

    food.status = "booked";
    food.receiver = req.user._id;
    await food.save();

    // TODO: Notify donor (email or push)
    res.json({ message: "Food booked successfully", food });
  } catch (error) {
    console.error("BookFood error:", error.message || error);
    res.status(500).json({ error: "Server error booking food" });
  }
};

export const getReceiverRequest = async (req, res) => {
  try {
    const { id } = req.params; // receiver id
    const foods = await Food.find({ receiver: id }).populate("donor", "name email");

    if (!foods.length) {
      return res.status(404).json({ message: "No foods found for this receiver" });
    }

    res.status(200).json(foods);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getDonorBookedFoods = async (req, res) => {
  try {
    const donorId  = req.params.id;
    const bookedFoods = await Food.find({
      donor: donorId,
      status: "booked",
    })
      .populate("receiver", "name email avatar");

    if (!bookedFoods.length) {
      return res.status(404).json({ message: "No booked foods found" });
    }

    res.status(200).json(bookedFoods);
  } catch (error) {
    console.error("Error fetching booked foods:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Mark collected (Donor or Receiver)
export const markCollected = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ error: "Food not found" });

    // Check ownership
    const isDonor = req.user.role === "donor" && String(food.donor) === String(req.user._id);
    const isReceiver = req.user.role === "receiver" && String(food.receiver) === String(req.user._id);

    if (!isDonor && !isReceiver) {
      return res.status(403).json({ error: "You are not authorized to mark this item as collected" });
    }

    food.status = "collected";
    await food.save();

    res.json({ message: "Marked as collected", food });
  } catch (error) {
    console.error("MarkCollected error:", error.message || error);
    res.status(500).json({ error: "Server error marking collected" });
  }
};
