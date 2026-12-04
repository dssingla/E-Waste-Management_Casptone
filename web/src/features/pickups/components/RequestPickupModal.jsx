import {
  useState,
} from "react";

import {
  CalendarDays,
  Truck,
  X,
} from "lucide-react";


const INITIAL_FORM = {
  item: "",
  category: "",
  weight: "",
  location: "",
  address: "",
  date: "",
  time: "",
};


export default function RequestPickupModal({
  onClose,
  onSubmit,
}) {
  const [form, setForm] =
    useState(INITIAL_FORM);

  const [submitting, setSubmitting] =
    useState(false);


  function updateField(
    field,
    value
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }


  async function handleSubmit(event) {
    event.preventDefault();

    setSubmitting(true);

    try {
      await onSubmit(form);

      setForm(INITIAL_FORM);

      onClose();
    } catch (error) {
      console.error(
        "Pickup request failed:",
        error
      );
    } finally {
      setSubmitting(false);
    }
  }


  return (
    <div
      className="
        fixed
        inset-0
        z-[100]
        flex
        items-center
        justify-center
        bg-black/60
        p-4
        backdrop-blur-sm
      "
      onMouseDown={onClose}
    >
      <div
        className="
          max-h-[90vh]
          w-full
          max-w-xl
          overflow-y-auto
          rounded-2xl
          border
          border-zinc-200
          bg-white
          shadow-2xl
          dark:border-[#26372c]
          dark:bg-[#0b1711]
        "
        onMouseDown={(event) =>
          event.stopPropagation()
        }
      >
        <form
          onSubmit={handleSubmit}
          className="p-6"
        >

          {/* HEADER */}

          <div
            className="
              flex
              items-start
              justify-between
            "
          >
            <div>

              <p
                className="
                  text-[9px]
                  font-bold
                  uppercase
                  tracking-[0.16em]
                  text-emerald-600
                  dark:text-emerald-400
                "
              >
                New Collection
              </p>

              <h2
                className="
                  mt-2
                  text-xl
                  font-semibold
                  text-zinc-900
                  dark:text-[#e7eee9]
                "
              >
                Request a Pickup
              </h2>

              <p
                className="
                  mt-1
                  text-xs
                  text-zinc-500
                  dark:text-[#718078]
                "
              >
                Schedule a collection
                for your electronic waste.
              </p>

            </div>

            <button
              type="button"
              onClick={onClose}
              className="
                grid
                h-8
                w-8
                place-items-center
                rounded-lg
                text-zinc-400
                hover:bg-zinc-100
                dark:hover:bg-[#16231b]
              "
            >
              <X size={16} />
            </button>
          </div>


          {/* FORM */}

          <div className="mt-6 space-y-4">

            <Input
              label="E-Waste Item"
              value={form.item}
              onChange={(value) =>
                updateField(
                  "item",
                  value
                )
              }
              placeholder="e.g. Old Laptop"
              required
            />


            <div
              className="
                grid
                grid-cols-1
                gap-4
                sm:grid-cols-2
              "
            >

              <Select
                label="Category"
                value={form.category}
                onChange={(value) =>
                  updateField(
                    "category",
                    value
                  )
                }
                options={[
                  "Laptop",
                  "Mobile",
                  "Computer",
                  "Monitor",
                  "Battery",
                  "Television",
                  "Other",
                ]}
              />


              <Input
                label="Estimated Weight"
                value={form.weight}
                onChange={(value) =>
                  updateField(
                    "weight",
                    value
                  )
                }
                placeholder="e.g. 5 kg"
                required
              />

            </div>


            <div
              className="
                grid
                grid-cols-1
                gap-4
                sm:grid-cols-2
              "
            >

              <Input
                label="City / Location"
                value={form.location}
                onChange={(value) =>
                  updateField(
                    "location",
                    value
                  )
                }
                placeholder="e.g. Patiala"
                required
              />

              <Input
                label="Pickup Address"
                value={form.address}
                onChange={(value) =>
                  updateField(
                    "address",
                    value
                  )
                }
                placeholder="Enter complete address"
                required
              />

            </div>


            <div
              className="
                grid
                grid-cols-1
                gap-4
                sm:grid-cols-2
              "
            >

              <Input
                label="Pickup Date"
                type="date"
                value={form.date}
                onChange={(value) =>
                  updateField(
                    "date",
                    value
                  )
                }
                required
              />


              <Input
                label="Preferred Time"
                type="time"
                value={form.time}
                onChange={(value) =>
                  updateField(
                    "time",
                    value
                  )
                }
                required
              />

            </div>


            {/* SUBMIT */}

            <button
              type="submit"
              disabled={submitting}
              className="
                mt-3
                flex
                h-11
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-zinc-900
                text-xs
                font-semibold
                text-white
                transition
                hover:bg-zinc-800
                disabled:cursor-not-allowed
                disabled:opacity-50
                dark:bg-[#d8e3db]
                dark:text-[#09110d]
                dark:hover:bg-white
              "
            >
              {submitting ? (
                "Submitting..."
              ) : (
                <>
                  <Truck size={15} />

                  Submit Pickup Request
                </>
              )}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}


/* ============================================================
   INPUT
============================================================ */

function Input({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) {
  return (
    <div>

      <label
        className="
          mb-1.5
          block
          text-[9px]
          font-bold
          uppercase
          tracking-wider
          text-zinc-500
          dark:text-[#718078]
        "
      >
        {label}
      </label>

      <div className="relative">

        {type === "date" && (
          <CalendarDays
            size={14}
            className="
              pointer-events-none
              absolute
              right-3
              top-1/2
              -translate-y-1/2
              text-zinc-400
            "
          />
        )}

        <input
          type={type}
          value={value}
          required={required}
          onChange={(event) =>
            onChange(
              event.target.value
            )
          }
          placeholder={placeholder}
          className="
            h-10
            w-full
            rounded-xl
            border
            border-zinc-200
            bg-zinc-50
            px-3
            text-xs
            outline-none
            transition
            placeholder:text-zinc-400
            focus:border-emerald-500
            focus:ring-2
            focus:ring-emerald-500/10
            dark:border-[#24342a]
            dark:bg-[#0e1b14]
            dark:text-[#e7eee9]
          "
        />

      </div>
    </div>
  );
}


/* ============================================================
   SELECT
============================================================ */

function Select({
  label,
  value,
  onChange,
  options,
}) {
  return (
    <div>

      <label
        className="
          mb-1.5
          block
          text-[9px]
          font-bold
          uppercase
          tracking-wider
          text-zinc-500
          dark:text-[#718078]
        "
      >
        {label}
      </label>

      <select
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value
          )
        }
        className="
          h-10
          w-full
          rounded-xl
          border
          border-zinc-200
          bg-zinc-50
          px-3
          text-xs
          outline-none
          focus:border-emerald-500
          dark:border-[#24342a]
          dark:bg-[#0e1b14]
          dark:text-[#e7eee9]
        "
      >
        <option value="">
          Select category
        </option>

        {options.map((option) => (
          <option
            key={option}
            value={option}
          >
            {option}
          </option>
        ))}
      </select>

    </div>
  );
}