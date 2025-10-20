
var IMAGES = [
  'images/attachment-0.png',
  'images/attachment-1.png',
  'images/attachment-2.png',
  'images/attachment-3.png',
  'images/attachment-4.png',
  'images/attachment-5.png',
  'images/attachment-6.png',
  'images/attachment-7.png'
];

var collage = document.getElementById('collage');

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function shuffle(array) {
  for (var i = array.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = array[i];
    array[i] = array[j];
    array[j] = tmp;
  }
  return array;
}

function createTile(src, index, total) {
  
  var el = document.createElement('div');
  el.className = 'tile';

  var areaW = collage.clientWidth;
  var areaH = collage.clientHeight;
  var sizeFactor = rand(0.12, 0.38);
  var w = Math.round(areaW * sizeFactor * rand(0.7, 1.2));
  var h = Math.round(areaH * sizeFactor * rand(0.6, 1.4));
  el.style.width = w + 'px';
  el.style.height = h + 'px';

  var left = rand(-0.08 * areaW, areaW - w + 0.08 * areaW);
  var top = rand(-0.08 * areaH, areaH - h + 0.08 * areaH);
  el.style.left = left + 'px';
  el.style.top = top + 'px';

  var rot = rand(-32, 32);
  el.style.transform = 'rotate(' + rot + 'deg) translateZ(0)';
  el.style.zIndex = Math.floor(rand(1, total));

  var img = document.createElement('img');
  img.alt = 'collage image ' + (index + 1);

  
  img.src = src;

  img.onerror = function() {
    console.log('failed to load: ' + src);
    if (!img.__triedFallback) {
      img.__triedFallback = true;
      if (typeof src === 'string' && src.indexOf('images/') === 0 && src.indexOf('images/images/') === -1) {
        var fb = src.replace(/^images\//, 'images/images/');
        console.log('trying fallback: ' + fb);
        img.src = fb;
        return;
      }
    }
    var miss = document.createElement('div');
   
    miss.style.left = '0';
    miss.style.top = '0';
    miss.style.right = '0';
    miss.style.bottom = '0';
    miss.style.display = 'flex';
    miss.style.alignItems = 'center';
    miss.style.justifyContent = 'center';
    miss.style.background = 'rgba(255,255,255,0.9)';
    miss.textContent = 'Image not found\n' + src;
   
    el.appendChild(miss);
  };

  el.appendChild(img);
  return el;
}

function buildCollage() {
  collage.innerHTML = '';
  var files = shuffle(IMAGES.slice());
  var count = Math.floor(rand(5, files.length + 1));
  for (var i = 0; i < count; i++) {
    var tile = createTile(files[i], i, count);
    collage.appendChild(tile);
  }
}

window.addEventListener('load', function() {
  buildCollage();
});

var rTO;
window.addEventListener('resize', function() {
  clearTimeout(rTO);
  rTO = setTimeout(buildCollage, 250);
});
