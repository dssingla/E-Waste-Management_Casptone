
from fastapi import FastAPI, UploadFile, File, HTTPException
from ultralytics import YOLO
from PIL import Image
from io import BytesIO
import base64

app = FastAPI(title="E-Waste YOLOv8 Detection API")

MODEL_PATH = (
    "/Users/Desktop/yolo-api/"
    "stage1_device_best(3).pt"
)

# Load the model once when the API starts
model = YOLO(MODEL_PATH)


@app.get("/health")
def health():
    return {
        "status": "running",
        "message": "YOLOv8 model is loaded",
        "classes": model.names
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    # Accept only supported image formats
    if file.content_type not in [
        "image/jpeg",
        "image/png",
        "image/webp"
    ]:
        raise HTTPException(
            status_code=400,
            detail="Upload a JPEG, PNG, or WebP image."
        )

    # Read image bytes
    image_bytes = await file.read()

    if not image_bytes:
        raise HTTPException(
            status_code=400,
            detail="The uploaded image is empty."
        )

    if len(image_bytes) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="Image must be 10 MB or smaller."
        )

    try:
        image = Image.open(
            BytesIO(image_bytes)
        ).convert("RGB")
    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Could not read the uploaded image."
        )

    # Run YOLOv8 inference
    results = model.predict(
        source=image,
        imgsz=640,
        conf=0.25,
        verbose=False
    )

    result = results[0]
    detections = []

    for box in result.boxes:
        class_id = int(box.cls.item())
        confidence = float(box.conf.item())
        x1, y1, x2, y2 = box.xyxy[0].tolist()

        detections.append({
            "class_id": class_id,
            "class_name": model.names[class_id],
            "confidence": round(confidence, 4),
            "bbox": {
                "x1": round(x1, 2),
                "y1": round(y1, 2),
                "x2": round(x2, 2),
                "y2": round(y2, 2)
            }
        })

    # Create an image with bounding boxes and class labels
    annotated_array = result.plot()
    annotated_image = Image.fromarray(
        annotated_array[:, :, ::-1]
    )

    image_buffer = BytesIO()
    annotated_image.save(
        image_buffer,
        format="JPEG",
        quality=90
    )

    encoded_image = base64.b64encode(
        image_buffer.getvalue()
    ).decode("utf-8")

    return {
        "success": True,
        "filename": file.filename,
        "image_width": image.width,
        "image_height": image.height,
        "detection_count": len(detections),
        "detections": detections,
        "annotated_image": (
            "data:image/jpeg;base64," + encoded_image
        )
    }
