import "@splinetool/viewer";

import {
    initNavbar
} from "./components/navbar.js";


let splineViewer = null;


// =========================================================
// SPLINE
// =========================================================

const initSpline = () => {

    const container =
        document.getElementById(
            "spline-container"
        );

    if (!container) {

        console.error(
            "Spline container not found"
        );

        return;
    }


    console.log(
        "Initializing Spline..."
    );


    splineViewer =
        document.createElement(
            "spline-viewer"
        );


    splineViewer.setAttribute(
        "url",
        "https://prod.spline.design/8PgI92gsTwcnG5Sg/scene.splinecode"
    );


    splineViewer.style.width =
        "100%";

    splineViewer.style.height =
        "100%";

    splineViewer.style.background =
        "transparent";


    container.appendChild(
        splineViewer
    );


    console.log(
        "Spline viewer added:",
        splineViewer
    );


    initParallax(container);
};


// =========================================================
// SPLINE PARALLAX
// =========================================================

const initParallax = (container) => {

    const STRENGTH = 20;

    const ROTATE_STRENGTH = 2;


    let targetX = 0;

    let targetY = 0;

    let currentX = 0;

    let currentY = 0;


    window.addEventListener(
        "mousemove",
        (e) => {

            const xRatio =
                (e.clientX /
                    window.innerWidth) -
                0.5;


            const yRatio =
                (e.clientY /
                    window.innerHeight) -
                0.5;


            targetX =
                xRatio *
                STRENGTH;


            targetY =
                yRatio *
                STRENGTH;

        }
    );


    const animate = () => {

        currentX +=
            (targetX - currentX) *
            0.08;


        currentY +=
            (targetY - currentY) *
            0.08;


        container.style.transform = `
            translate(${currentX}px, ${currentY}px)
            rotateX(${
                -currentY *
                (ROTATE_STRENGTH / STRENGTH)
            }deg)
            rotateY(${
                currentX *
                (ROTATE_STRENGTH / STRENGTH)
            }deg)
            scale(1.05)
        `;


        requestAnimationFrame(
            animate
        );

    };


    animate();
};


// =========================================================
// APP INITIALIZATION
// =========================================================

const initApp = () => {

    console.log(
        "Certify Frontend Initialized"
    );


  

    initNavbar();


    
    initSpline();

};


// =========================================================
// START APPLICATION
// =========================================================

document.addEventListener("DOMContentLoaded",initApp);