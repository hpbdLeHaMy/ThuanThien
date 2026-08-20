window.addEventListener("DOMContentLoaded", () => {


    // =====================================================
    // LENIS
    // =====================================================

    const lenis = new Lenis({

        duration: 1.2,

        smoothWheel: true,

        // ==============================
        // QUAN TRỌNG
        // giảm số này = phải lăn nhiều hơn
        // ==============================
        wheelMultiplier: 0.50

    });


    function raf(time) {

        lenis.raf(time);

        requestAnimationFrame(raf);

    }


    requestAnimationFrame(raf);



    // =====================================================
    // ELEMENTS
    // =====================================================

    const morphSection =
        document.querySelector(
            ".morph-section"
        );


    const scene1 =
        document.querySelector(
            ".scene-1"
        );


    const scene2 =
        document.querySelector(
            ".scene-2"
        );


    const scene3 =
        document.querySelector(
            ".scene-3"
        );


    const scene4 =
        document.querySelector(
            ".scene-4"
        );


    const scene1Title =
        document.querySelector(
            ".scene1-title"
        );


    const scene2Title =
        document.querySelector(
            ".scene2-title"
        );


    const scene2Small =
        document.querySelector(
            ".scene2-small"
        );


    const scene3Title =
        document.querySelector(
            ".scene3-title"
        );


    const scene3Small =
        document.querySelector(
            ".scene3-small"
        );


    const birthdayWeb =
        document.getElementById(
            "birthday-web"
        );


    const top =
        document.querySelector(
            ".top"
        );


    const bottom =
        document.querySelector(
            ".bottom"
        );



    // =====================================================
    // HELPERS
    // =====================================================

    function clamp(
        value,
        min,
        max
    ) {

        return Math.min(
            Math.max(
                value,
                min
            ),
            max
        );

    }



    function smoothstep(value) {

        value =
            clamp(
                value,
                0,
                1
            );


        return (
            value *
            value *
            (
                3 -
                2 *
                value
            )
        );

    }



    function rangeProgress(
        progress,
        start,
        end
    ) {

        return smoothstep(

            (
                progress -
                start
            )
            /
            (
                end -
                start
            )

        );

    }



    // =====================================================
    // INTRO
    // =====================================================

    gsap.from(
        ".scene1-title span",
        {

            y: 120,

            opacity: 0,

            duration: 1.2,

            stagger: 0.1,

            ease: "power4.out"

        }
    );


    gsap.from(
        ".top span",
        {

            y: -20,

            opacity: 0,

            duration: 0.8,

            stagger: 0.1,

            ease: "power3.out"

        }
    );


    gsap.from(
        ".bottom span",
        {

            y: 20,

            opacity: 0,

            duration: 0.8,

            stagger: 0.1,

            ease: "power3.out"

        }
    );



    // =====================================================
    // ANIMATION CHUNG
    // SLIDE 2 + SLIDE 3
    // =====================================================

    function animateNormalScene(
        scene,
        title,
        small,
        enterProgress,
        exitProgress
    ) {


        const opacity =
            enterProgress *
            (
                1 -
                exitProgress
            );



        // =========================
        // SCENE
        // =========================

        gsap.set(
            scene,
            {

                opacity:
                    opacity

            }
        );



        // =========================
        // TITLE
        // =========================

        gsap.set(
            title,
            {

                y:

                    160 *
                    (
                        1 -
                        enterProgress
                    )

                    -

                    180 *
                    exitProgress,


                scale:

                    (
                        0.55 +
                        enterProgress *
                        0.45
                    )

                    *

                    (
                        1 -
                        exitProgress *
                        0.35
                    ),


                rotation:

                    5 *
                    (
                        1 -
                        enterProgress
                    )

                    -

                    3 *
                    exitProgress

            }
        );



        // =========================
        // SMALL TEXT
        // =========================

        gsap.set(
            small,
            {

                y:

                    40 *
                    (
                        1 -
                        enterProgress
                    )

                    -

                    50 *
                    exitProgress,


                opacity:
                    opacity

            }
        );

    }



    // =====================================================
    // UPDATE MORPH
    // =====================================================

    function updateMorph(scroll) {


        if (!morphSection) {

            return;

        }



        const start =
            morphSection.offsetTop;


        const distance =
            morphSection.offsetHeight -
            window.innerHeight;



        let progress =
            (
                scroll -
                start
            )
            /
            distance;



        progress =
            clamp(
                progress,
                0,
                1
            );



        // =================================================
        // SLIDE 1
        // =================================================

        const scene1Exit =
            rangeProgress(
                progress,
                0.05,
                0.25
            );



        gsap.set(
            scene1,
            {

                opacity:
                    1 -
                    scene1Exit

            }
        );



        gsap.set(
            scene1Title,
            {

                y:
                    -180 *
                    scene1Exit,


                scale:
                    1 -
                    scene1Exit *
                    0.35,


                rotation:
                    -3 *
                    scene1Exit

            }
        );



        // =================================================
        // SLIDE 2
        // =================================================

        const scene2Enter =
            rangeProgress(
                progress,
                0.12,
                0.30
            );


        const scene2Exit =
            rangeProgress(
                progress,
                0.35,
                0.52
            );



        animateNormalScene(

            scene2,

            scene2Title,

            scene2Small,

            scene2Enter,

            scene2Exit

        );



        // =================================================
        // SLIDE 3
        // =================================================

        const scene3Enter =
            rangeProgress(
                progress,
                0.42,
                0.60
            );


        const scene3Exit =
            rangeProgress(
                progress,
                0.65,
                0.82
            );



        animateNormalScene(

            scene3,

            scene3Title,

            scene3Small,

            scene3Enter,

            scene3Exit

        );



        // =================================================
        // SLIDE 4
        // BIRTHDAY WEB
        // =================================================

        const scene4Enter =
            rangeProgress(
                progress,
                0.72,
                0.94
            );



        gsap.set(
            scene4,
            {

                opacity:
                    scene4Enter

            }
        );



        gsap.set(
            birthdayWeb,
            {

                y:

                    160 *
                    (
                        1 -
                        scene4Enter
                    ),


                scale:

                    0.55 +
                    scene4Enter *
                    0.45,


                rotation:

                    5 *
                    (
                        1 -
                        scene4Enter
                    )

            }
        );



        // =================================================
        // CHỈ CHO BẤM KHI ĐẾN SLIDE 4
        // =================================================

        if (
            progress >
            0.90
        ) {

            scene4.style.pointerEvents =
                "auto";

            birthdayWeb.style.pointerEvents =
                "auto";

        }

        else {

            scene4.style.pointerEvents =
                "none";

            birthdayWeb.style.pointerEvents =
                "none";

        }



        // =================================================
        // TOP / BOTTOM
        // =================================================

        const uiExit =
            rangeProgress(
                progress,
                0.68,
                0.88
            );



        gsap.set(
            top,
            {

                y:
                    -40 *
                    uiExit,


                opacity:
                    1 -
                    uiExit

            }
        );



        gsap.set(
            bottom,
            {

                y:
                    40 *
                    uiExit,


                opacity:
                    1 -
                    uiExit

            }
        );



        // =================================================
        // THREE.JS
        // =================================================

        window.dispatchEvent(

            new CustomEvent(
                "heroScroll",
                {

                    detail: {

                        progress:
                            progress

                    }

                }
            )

        );

    }



    // =====================================================
    // SCROLL
    // =====================================================

    lenis.on(
        "scroll",
        ({ scroll }) => {

            updateMorph(
                scroll
            );

        }
    );



    // =====================================================
    // RESIZE
    // =====================================================

    window.addEventListener(
        "resize",
        () => {

            updateMorph(
                window.scrollY
            );

        }
    );



    // =====================================================
    // INITIAL
    // =====================================================

    updateMorph(
        window.scrollY
    );



    // =====================================================
    // CUSTOM CURSOR
    // =====================================================

    const cursor =
        document.getElementById(
            "custom-cursor"
        );


    if (cursor) {


        let mouseX =
            window.innerWidth / 2;


        let mouseY =
            window.innerHeight / 2;


        let currentX =
            mouseX;


        let currentY =
            mouseY;



        window.addEventListener(
            "mousemove",
            (event) => {


                mouseX =
                    event.clientX;


                mouseY =
                    event.clientY;


            }
        );



        function animateCursor() {


            currentX +=

                (
                    mouseX -
                    currentX
                )

                *

                0.18;



            currentY +=

                (
                    mouseY -
                    currentY
                )

                *

                0.18;



            cursor.style.left =
                currentX +
                "px";


            cursor.style.top =
                currentY +
                "px";


            requestAnimationFrame(
                animateCursor
            );

        }



        animateCursor();

    }


});