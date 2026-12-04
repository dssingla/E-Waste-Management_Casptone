import {
  ImagePlus,
  Upload,
  X,
} from "lucide-react";

export default function ImageUploader({
  file,
  preview,
  onFileChange,
  onRemove,
}) {
  return (
    <div className="space-y-4">

      {!preview ? (

        <label
          className="
            group
            flex
            min-h-[320px]
            cursor-pointer
            flex-col
            items-center
            justify-center
            rounded-2xl
            border
            border-dashed
            border-zinc-300
            bg-zinc-50
            p-8
            text-center
            transition
            hover:border-zinc-500
            hover:bg-zinc-100
            dark:border-[#2b3c32]
            dark:bg-[#09110d]
            dark:hover:border-[#52675a]
            dark:hover:bg-[#0d1812]
          "
        >

          <div
            className="
              grid
              h-14
              w-14
              place-items-center
              rounded-2xl
              bg-white
              text-zinc-500
              shadow-sm
              dark:bg-[#142119]
              dark:text-[#9eb3a5]
            "
          >
            <ImagePlus size={24} />
          </div>

          <p
            className="
              mt-5
              text-sm
              font-semibold
            "
          >
            Upload E-Waste Image
          </p>

          <p
            className="
              mt-2
              max-w-xs
              text-xs
              leading-5
              text-zinc-500
              dark:text-[#68776e]
            "
          >
            Upload a clear image of the
            electronic device or component
            you want the AI model to analyse.
          </p>

          <span
            className="
              mt-5
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-zinc-900
              px-4
              py-2.5
              text-xs
              font-semibold
              text-white
              dark:bg-[#d8e3db]
              dark:text-[#09110d]
            "
          >
            <Upload size={14} />
            Choose Image
          </span>

          <p
            className="
              mt-3
              text-[9px]
              text-zinc-400
              dark:text-[#5e6c64]
            "
          >
            JPG, JPEG, PNG, WEBP
          </p>

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="hidden"
            onChange={(event) => {
              const selectedFile =
                event.target.files?.[0];

              if (selectedFile) {
                onFileChange(selectedFile);
              }
            }}
          />

        </label>

      ) : (

        <div
          className="
            overflow-hidden
            rounded-2xl
            border
            border-zinc-200
            bg-white
            dark:border-[#203027]
            dark:bg-[#0c1611]
          "
        >

          <div
            className="
              relative
              aspect-video
              bg-zinc-100
              dark:bg-[#07100c]
            "
          >

            <img
              src={preview}
              alt="Selected e-waste"
              className="
                h-full
                w-full
                object-contain
              "
            />

            <button
              type="button"
              onClick={onRemove}
              className="
                absolute
                right-3
                top-3
                grid
                h-9
                w-9
                place-items-center
                rounded-full
                bg-black/70
                text-white
                backdrop-blur
                transition
                hover:bg-black
              "
            >
              <X size={16} />
            </button>

          </div>

          <div className="p-4">

            <p
              className="
                truncate
                text-xs
                font-semibold
              "
            >
              {file?.name}
            </p>

            <p
              className="
                mt-1
                text-[10px]
                text-zinc-500
                dark:text-[#65736b]
              "
            >
              {(file?.size / 1024 / 1024).toFixed(2)}
              {" "}MB
            </p>

          </div>

        </div>

      )}

    </div>
  );
}