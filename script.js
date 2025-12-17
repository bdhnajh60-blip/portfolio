var btn = document.getElementsByClassName("btn");
var gallery = document.getElementById("gallery");

var img = [
  "img/footo1/footo1.jpg",
  "img/footo1/footo2.jpg",
  "img/footo1/footo3.jpg"
];

for (let i = 0; i < btn.length; i++) {
  btn[i].onclick = function () {
    gallery.src = img[i];
  };
}
