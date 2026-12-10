/* Big ASCII donut behind the links section (from BinaryVortex/ASCII-Donut-Animation) */
(function () {
    var preTag = document.getElementById('donut');
    if (!preTag) return;

    var A = 1, B = 1;
    var width = 100;  // chars across (kept ~1.75:1 to offset tall character cells)
    var height = 57;  // chars down

    function renderAsciiFrame() {
        var b = [], z = [];
        A += 0.07;
        B += 0.03;
        var cA = Math.cos(A), sA = Math.sin(A), cB = Math.cos(B), sB = Math.sin(B);

        for (var k = 0; k < width * height; k++) {
            b[k] = k % width == width - 1 ? '\n' : ' ';
            z[k] = 0;
        }

        for (var j = 0; j < 6.28; j += 0.06) {
            var ct = Math.cos(j), st = Math.sin(j);
            for (var i = 0; i < 6.28; i += 0.04) {
                var sp = Math.sin(i), cp = Math.cos(i),
                    h = ct + 2,
                    D = 1 / (sp * h * sA + st * cA + 5),
                    t = sp * h * cA - st * sA;

                var x = Math.floor(width / 2 + (width / 4) * D * (cp * h * cB - t * sB));
                var y = Math.floor(height / 2 + (height / 4) * D * (cp * h * sB + t * cB));
                var o = x + width * y;
                var N = Math.floor(8 * ((st * sA - sp * ct * cA) * cB - sp * ct * sA - st * cA - cp * ct * sB));

                if (y < height && y >= 0 && x >= 0 && x < width - 1 && D > z[o]) {
                    z[o] = D;
                    b[o] = '.,-~:;=!*#$@'[N > 0 ? N : 0];
                }
            }
        }
        preTag.textContent = b.join('');
    }

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var timer = null;
    function play() { if (!timer) timer = setInterval(renderAsciiFrame, window.matchMedia('(pointer:coarse)').matches ? 100 : 80); }
    function pause() { clearInterval(timer); timer = null; }

    renderAsciiFrame();
    if (!reduceMotion) {
        // only animate while the section is on screen
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                entries[0].isIntersecting ? play() : pause();
            }).observe(preTag.parentElement);
        } else {
            play();
        }
    }
})();
