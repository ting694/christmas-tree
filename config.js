window.CONFIG = {
  title: "圣诞快乐",
  blessing: "愿你被温柔以待，岁岁平安",
  heartBlessing: "把喜欢都给你",
  // 照片放进 photos 文件夹，在这里写文件名（区分大小写）
  photos: ["photos/1.jpg","photos/2.jpg","photos/3.jpg","photos/4.jpg","photos/5.jpg","photos/6.jpg"],
  // 默认走公共 CDN；国内访问慢时，可下载后改成自己服务器上的路径
  mediapipe: {
    lib: "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs",
    wasm: "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm",
    model: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task"
  }
};
