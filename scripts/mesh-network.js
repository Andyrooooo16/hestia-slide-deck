function wrapSlideContent() {
  document.querySelectorAll('.reveal .slides section').forEach(section => {
    if (section.querySelector('.slide-inner')) return;
    const inner = document.createElement('div');
    inner.className = 'slide-inner';
    while (section.firstChild) inner.appendChild(section.firstChild);
    section.appendChild(inner);
  });
}

function createMeshSvg() {
  const nodes = [
    { x: 0.08, y: 0.12, r: 2.2, delay: 0    },
    { x: 0.20, y: 0.06, r: 1.6, delay: 0.5  },
    { x: 0.38, y: 0.18, r: 2.4, delay: 1.0  },
    { x: 0.55, y: 0.08, r: 1.8, delay: 0.3  },
    { x: 0.72, y: 0.22, r: 2.0, delay: 1.4  },
    { x: 0.87, y: 0.10, r: 1.5, delay: 0.7  },
    { x: 0.93, y: 0.30, r: 2.1, delay: 1.8  },
    { x: 0.14, y: 0.45, r: 1.7, delay: 0.9  },
    { x: 0.45, y: 0.40, r: 1.9, delay: 0.2  },
    { x: 0.62, y: 0.52, r: 2.3, delay: 1.1  },
    { x: 0.80, y: 0.48, r: 1.6, delay: 0.6  },
    { x: 0.25, y: 0.70, r: 2.0, delay: 1.6  },
    { x: 0.50, y: 0.78, r: 1.8, delay: 0.4  },
    { x: 0.75, y: 0.72, r: 2.2, delay: 1.2  },
  ];

  const links = [
    [0,1],[1,2],[2,3],[3,4],[4,5],[5,6],
    [0,7],[7,8],[8,9],[9,10],[10,6],
    [7,11],[11,12],[12,13],[13,10],
    [2,8],[4,9],[1,7],[3,8],[12,9],
  ];

  const w = 1280, h = 720;
  const px = nodes.map(n => ({ x: n.x * w, y: n.y * h, r: n.r, delay: n.delay }));

  let svgLines = '';
  links.forEach(([a, b], i) => {
    const bright = i % 4 === 0 ? ' bright' : '';
    svgLines += `<line class="mesh-link${bright}" x1="${px[a].x.toFixed(1)}" y1="${px[a].y.toFixed(1)}" x2="${px[b].x.toFixed(1)}" y2="${px[b].y.toFixed(1)}" style="animation-delay:${(i * 0.38).toFixed(2)}s"/>`;
  });

  let svgNodes = '';
  px.forEach((n, i) => {
    const haloDel = `animation-delay:${n.delay}s`;
    svgNodes += `
      <g style="${haloDel}">
        <circle class="mesh-halo"  cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${(n.r * 5).toFixed(1)}" fill="rgba(200,178,115,0.06)" style="${haloDel}"/>
        <circle class="mesh-ring"  cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${(n.r * 2.6).toFixed(1)}" style="${haloDel}"/>
        <circle class="mesh-dot"   cx="${n.x.toFixed(1)}" cy="${n.y.toFixed(1)}" r="${n.r.toFixed(1)}" style="${haloDel}"/>
      </g>`;
  });

  return `<div class="mesh-bg" aria-hidden="true"><svg class="mesh-bg-svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">${svgLines}${svgNodes}</svg></div>`;
}

function injectMeshBackgrounds() {
  document.querySelectorAll('.reveal .slides section').forEach(section => {
    if (section.classList.contains('no-mesh')) return;
    const inner = section.querySelector('.slide-inner');
    if (!inner) return;
    if (inner.querySelector('.mesh-bg')) return;
    inner.insertAdjacentHTML('afterbegin', createMeshSvg());
  });
}
