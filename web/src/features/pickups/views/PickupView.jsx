import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ArrowRight,
  Plus,
} from "lucide-react";

import PickupCard from "../components/PickupCard";
import PickupStats from "../components/PickupStats";
import PickupFilters from "../components/PickupFilters";
import PickupDetailsModal from "../components/PickupDetailsModal";
import RequestPickupModal from "../components/RequestPickupModal";

import {
  PICKUP_STATUS,
} from "../models/pickup.model";

import {
  getPickups,
  createPickupRequest,
} from "../api/pickupApi";

import {
  filterPickups,
  getPickupStats,
} from "../presenters/pickup.presenter";


export default function PickupView() {

  const [pickups, setPickups] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState(PICKUP_STATUS.ALL);

  const [selectedPickup, setSelectedPickup] =
    useState(null);

  const [showRequestModal, setShowRequestModal] =
    useState(false);


  /* ==========================================================
     LOAD PICKUPS
  ========================================================== */

  useEffect(() => {
    loadPickups();
  }, []);


  async function loadPickups() {
    try {
      setLoading(true);
      setError("");

      const data =
        await getPickups();

      setPickups(data);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to load pickups."
      );
    } finally {
      setLoading(false);
    }
  }


  /* ==========================================================
     FILTER
  ========================================================== */

  const filteredPickups = useMemo(() => {
    return filterPickups(
      pickups,
      search,
      status
    );
  }, [
    pickups,
    search,
    status,
  ]);


  /* ==========================================================
     STATS
  ========================================================== */

  const stats = useMemo(() => {
    return getPickupStats(
      pickups
    );
  }, [pickups]);


  /* ==========================================================
     CREATE PICKUP
  ========================================================== */

  async function handleCreatePickup(form) {
    try {
      const newPickup =
        await createPickupRequest(
          form
        );

      setPickups((current) => [
        newPickup,
        ...current,
      ]);

      setShowRequestModal(false);
    } catch (err) {
      console.error(err);

      setError(
        "Unable to create pickup request."
      );
    }
  }


  return (
    <div className="space-y-7">

      {/* ======================================================
          HEADER
      ====================================================== */}

      <section>

        <div
          className="
            flex
            flex-col
            gap-5
            md:flex-row
            md:items-end
            md:justify-between
          "
        >

          <div>

            <p
              className="
                text-[9px]
                font-bold
                uppercase
                tracking-[0.18em]
                text-emerald-600
                dark:text-emerald-400
              "
            >
              COLLECTION MANAGEMENT
            </p>

            <h1
              className="
                mt-2
                text-3xl
                font-semibold
                tracking-tight
                text-zinc-900
                dark:text-[#e7eee9]
              "
            >
              Pickups
            </h1>

            <p
              className="
                mt-1
                max-w-xl
                text-xs
                leading-5
                text-zinc-500
                dark:text-[#718078]
              "
            >
              Schedule, track and manage
              your e-waste collection
              requests from one place.
            </p>

          </div>


          <button
            type="button"
            onClick={() =>
              setShowRequestModal(true)
            }
            className="
              inline-flex
              h-10
              items-center
              justify-center
              gap-2
              rounded-xl
              bg-zinc-900
              px-4
              text-xs
              font-semibold
              text-white
              transition
              hover:bg-zinc-800
              dark:bg-[#d8e3db]
              dark:text-[#09110d]
              dark:hover:bg-white
            "
          >
            <Plus size={15} />

            Request Pickup
          </button>

        </div>

      </section>


      {/* ======================================================
          ERROR
      ====================================================== */}

      {error && (
        <div
          className="
            rounded-xl
            border
            border-red-200
            bg-red-50
            px-4
            py-3
            text-xs
            text-red-700
            dark:border-red-900/40
            dark:bg-red-950/20
            dark:text-red-400
          "
        >
          {error}
        </div>
      )}


      {/* ======================================================
          STATS
      ====================================================== */}

      <PickupStats
        stats={stats}
      />


      {/* ======================================================
          FILTERS
      ====================================================== */}

      <PickupFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
      />


      {/* ======================================================
          LIST HEADER
      ====================================================== */}

      <section>

        <div
          className="
            mb-4
            flex
            items-end
            justify-between
          "
        >

          <div>

            <h2
              className="
                text-sm
                font-semibold
                text-zinc-900
                dark:text-[#e7eee9]
              "
            >
              Your Pickups
            </h2>

            <p
              className="
                mt-1
                text-[10px]
                text-zinc-500
                dark:text-[#68776e]
              "
            >
              Track the progress of
              your e-waste collections.
            </p>

          </div>


          <span
            className="
              text-[10px]
              text-zinc-400
              dark:text-[#596860]
            "
          >
            {filteredPickups.length} results
          </span>

        </div>


        {/* ====================================================
            LOADING
        ==================================================== */}

        {loading ? (
          <LoadingState />
        ) : (
          <div className="space-y-3">

            {filteredPickups.map(
              (pickup) => (
                <PickupCard
                  key={pickup.id}
                  pickup={pickup}
                  onView={() =>
                    setSelectedPickup(
                      pickup
                    )
                  }
                />
              )
            )}

          </div>
        )}


        {/* ====================================================
            EMPTY
        ==================================================== */}

        {!loading &&
          filteredPickups.length === 0 && (
            <EmptyState />
          )}

      </section>


      {/* ======================================================
          DETAILS MODAL
      ====================================================== */}

      {selectedPickup && (
        <PickupDetailsModal
          pickup={selectedPickup}
          onClose={() =>
            setSelectedPickup(null)
          }
        />
      )}


      {/* ======================================================
          REQUEST MODAL
      ====================================================== */}

      {showRequestModal && (
        <RequestPickupModal
          onClose={() =>
            setShowRequestModal(false)
          }
          onSubmit={
            handleCreatePickup
          }
        />
      )}

    </div>
  );
}


/* ============================================================
   LOADING STATE
============================================================ */

function LoadingState() {
  return (
    <div className="space-y-3">

      {[1, 2, 3].map(
        (item) => (
          <div
            key={item}
            className="
              h-40
              animate-pulse
              rounded-2xl
              border
              border-zinc-200
              bg-zinc-100
              dark:border-[#203027]
              dark:bg-[#101c15]
            "
          />
        )
      )}

    </div>
  );
}


/* ============================================================
   EMPTY STATE
============================================================ */

function EmptyState() {
  return (
    <div
      className="
        rounded-2xl
        border
        border-dashed
        border-zinc-300
        bg-white
        py-16
        text-center
        dark:border-[#304238]
        dark:bg-[#0b1711]
      "
    >

      <div
        className="
          mx-auto
          grid
          h-12
          w-12
          place-items-center
          rounded-xl
          bg-zinc-100
          text-zinc-400
          dark:bg-[#15231b]
        "
      >
        <Plus size={20} />
      </div>

      <h3
        className="
          mt-4
          text-sm
          font-semibold
          text-zinc-900
          dark:text-[#e7eee9]
        "
      >
        No pickups found
      </h3>

      <p
        className="
          mt-1
          text-xs
          text-zinc-500
          dark:text-[#68776e]
        "
      >
        Try changing your search
        or status filter.
      </p>

    </div>
  );
}