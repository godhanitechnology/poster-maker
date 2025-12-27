import { useRef, useState, useEffect } from "react";
import t1 from "../assets/t1.jpg";

const PosterEditor = () => {
  const canvasRef = useRef(null);
  const [userImage, setUserImage] = useState(null);
  const [userName, setUserName] = useState("");

  // TEMPLATE SIZE (same as original image)
  const WIDTH = 1080;
  const HEIGHT = 1080;

  // IMAGE POSITION (adjust once)
  const IMG_X = 110;
  const IMG_Y = 575;
  const IMG_SIZE = 315; // square

  // NAME POSITION
  const NAME_X = 110;
  const NAME_Y = 960;

  useEffect(() => {
    drawCanvas();
  }, [userImage, userName]);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = WIDTH;
    canvas.height = HEIGHT;

    const template = new Image();
    template.src = t1;

    template.onload = () => {
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      ctx.drawImage(template, 0, 0, WIDTH, HEIGHT);

      // Draw square cropped user image
      if (userImage) {
        const img = new Image();
        img.src = userImage;

        img.onload = () => {
          const size = Math.min(img.width, img.height);
          const sx = (img.width - size) / 2;
          const sy = (img.height - size) / 2;

          ctx.drawImage(
            img,
            sx,
            sy,
            size,
            size,
            IMG_X,
            IMG_Y,
            IMG_SIZE,
            IMG_SIZE
          );
        };
      }

      // Draw user name
      if (userName) {
        ctx.font = "bold 42px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "left";
        ctx.fillText(userName, NAME_X, NAME_Y);
      }
    };
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setUserImage(reader.result);
    reader.readAsDataURL(file);
  };

  const downloadPoster = () => {
    const link = document.createElement("a");
    link.download = "poster.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="h-screen w-full flex flex-col md:flex-row items-center justify-center bg-gray-100 gap-6 p-4">
      {/* CANVAS */}
      <div className="flex justify-center items-center w-full md:w-1/2">
        <canvas
          ref={canvasRef}
          className="max-h-[90vh] max-w-full rounded-lg shadow-lg"
        />
      </div>

      {/* CONTROLS */}
      <div className="w-full md:w-1/2 flex flex-col gap-4 max-w-sm">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full border border-black p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="Enter your name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="border px-4 py-2 rounded"
        />

        <button
          onClick={downloadPoster}
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Download Poster
        </button>
      </div>
    </div>
  );
};

export default PosterEditor;
