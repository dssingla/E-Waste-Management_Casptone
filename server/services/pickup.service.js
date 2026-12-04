const mongoose = require("mongoose");

const Pickup = require("../models/pickup.model");


/*
|--------------------------------------------------------------------------
| CREATE PICKUP
|--------------------------------------------------------------------------
*/
async function createPickup(data) {
  const pickupId = `PK-${Date.now()}`;

  const pickup = await Pickup.create({
    pickupId,

    user: data.user,

    item: data.item,

    category: data.category,

    weight: data.weight,

    location: data.location,

    address: data.address,

    pickupDate: data.pickupDate,

    pickupTime: data.pickupTime,

    notes: data.notes || "",

    status: "PENDING",
  });

  return pickup;
}


/*
|--------------------------------------------------------------------------
| GET ALL PICKUPS
|--------------------------------------------------------------------------
| Used by:
| ADMIN
| RECYCLER
| COLLECTOR
|--------------------------------------------------------------------------
*/
async function getAllPickups() {
  return Pickup.find()
    .populate(
      "user",
      "name email role"
    )
    .sort({
      createdAt: -1,
    });
}


/*
|--------------------------------------------------------------------------
| GET USER PICKUPS
|--------------------------------------------------------------------------
| Normal users can only see their
| own pickup requests.
|--------------------------------------------------------------------------
*/
async function getUserPickups(userId) {
  return Pickup.find({
    user: userId,
  })
    .populate(
      "user",
      "name email role"
    )
    .sort({
      createdAt: -1,
    });
}


/*
|--------------------------------------------------------------------------
| GET PICKUP BY ID
|--------------------------------------------------------------------------
*/
async function getPickupById(id) {
  /*
   * Support both:
   *
   * /api/pickups/PK-123
   *
   * and
   *
   * /api/pickups/66abc...
   */

  if (
    mongoose.Types.ObjectId.isValid(id)
  ) {
    return Pickup.findOne({
      $or: [
        {
          _id: id,
        },
        {
          pickupId: id,
        },
      ],
    }).populate(
      "user",
      "name email role"
    );
  }

  return Pickup.findOne({
    pickupId: id,
  }).populate(
    "user",
    "name email role"
  );
}


/*
|--------------------------------------------------------------------------
| UPDATE PICKUP STATUS
|--------------------------------------------------------------------------
*/
async function updatePickupStatus(
  id,
  status
) {
  const filter =
    mongoose.Types.ObjectId.isValid(id)
      ? {
          $or: [
            {
              _id: id,
            },
            {
              pickupId: id,
            },
          ],
        }
      : {
          pickupId: id,
        };

  return Pickup.findOneAndUpdate(
    filter,

    {
      $set: {
        status,
      },
    },

    {
      new: true,

      runValidators: true,
    }
  ).populate(
    "user",
    "name email role"
  );
}


/*
|--------------------------------------------------------------------------
| DELETE PICKUP
|--------------------------------------------------------------------------
*/
async function deletePickup(id) {
  const filter =
    mongoose.Types.ObjectId.isValid(id)
      ? {
          $or: [
            {
              _id: id,
            },
            {
              pickupId: id,
            },
          ],
        }
      : {
          pickupId: id,
        };

  return Pickup.findOneAndDelete(
    filter
  );
}


/*
|--------------------------------------------------------------------------
| GET PICKUPS BY STATUS
|--------------------------------------------------------------------------
| Useful later for:
|
| Dashboard
| Analytics
| Admin panel
| Collector panel
|--------------------------------------------------------------------------
*/
async function getPickupsByStatus(
  status
) {
  return Pickup.find({
    status,
  })
    .populate(
      "user",
      "name email role"
    )
    .sort({
      createdAt: -1,
    });
}


/*
|--------------------------------------------------------------------------
| GET PICKUP STATISTICS
|--------------------------------------------------------------------------
| Used later by the dashboard.
|--------------------------------------------------------------------------
*/
async function getPickupStatistics() {
  const [
    total,
    pending,
    scheduled,
    assigned,
    pickedUp,
    completed,
    cancelled,
  ] = await Promise.all([
    Pickup.countDocuments(),

    Pickup.countDocuments({
      status: "PENDING",
    }),

    Pickup.countDocuments({
      status: "SCHEDULED",
    }),

    Pickup.countDocuments({
      status: "ASSIGNED",
    }),

    Pickup.countDocuments({
      status: "PICKED_UP",
    }),

    Pickup.countDocuments({
      status: "COMPLETED",
    }),

    Pickup.countDocuments({
      status: "CANCELLED",
    }),
  ]);

  return {
    total,
    pending,
    scheduled,
    assigned,
    pickedUp,
    completed,
    cancelled,
  };
}


/*
|--------------------------------------------------------------------------
| EXPORT SERVICES
|--------------------------------------------------------------------------
*/
module.exports = {
  createPickup,

  getAllPickups,

  getUserPickups,

  getPickupById,

  updatePickupStatus,

  deletePickup,

  getPickupsByStatus,

  getPickupStatistics,
};