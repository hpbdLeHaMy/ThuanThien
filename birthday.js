const nutso1 = document.getElementById('nutso1');

const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const page3 = document.getElementById('page3');

const passInput = document.getElementById('passInput');

const circleShape = document.getElementById('circleShape');


// ========================================
// HIỆU ỨNG CHUYỂN CẢNH "VÒNG TRÒN LAN TOẢ"
// (dùng chung cho Trang 1→2 và Trang 2→3)
// ========================================

function circleTransition({
    x,
    y,
    onCovered,
    onRevealed,
    inDuration = 0.55,
    inEase = "power2.in",
    outDuration = 0.55,
    outEase = "power2.out"
}) {

    const maxDist = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
    );

    const scaleAmount = (maxDist / 10) * 1.15;

    gsap.set(circleShape, {
        x: x,
        y: y,
        xPercent: -50,
        yPercent: -50,
        scale: 0
    });

    const tl = gsap.timeline();

    tl.to(circleShape, {
        scale: scaleAmount,
        duration: inDuration,
        ease: inEase,

        onComplete: () => {
            if (onCovered) onCovered();
        }
    })

    .to(circleShape, {
        scale: 0,
        duration: outDuration,
        ease: outEase,

        onComplete: () => {
            if (onRevealed) onRevealed();
        }

    }, "+=0.05");

    return tl;
}


// ========================================
// PAGE 1 → PAGE 2
// ========================================

nutso1.addEventListener('click', (event) => {

    const x = event.clientX;
    const y = event.clientY;

    gsap.to('.slide-img', {
        y: -30,
        opacity: 0,
        duration: 0.4,
        ease: "power1.in"
    });

    circleTransition({

        x,
        y,

        onCovered: () => {

            page1.style.display = "none";
            page2.style.display = "flex";

        }

    });

});


// ========================================
// CODE PASS CŨ
// GIỮ LẠI ĐỂ KHÔNG ẢNH HƯỞNG PHẦN KHÁC
// ========================================

function appendNum(num) {

    if (!passInput) return;

    if (passInput.value.length < 8) {
        passInput.value += num;
    }

}


function clearNum() {

    if (!passInput) return;

    passInput.value =
        passInput.value.slice(0, -1);

}


// ========================================
// HIỆU ỨNG NHẬP SAI CŨ
// ========================================

function shakeWrongPass() {

    if (!passInput) return;

    passInput.classList.add('input-error');

    const tl = gsap.timeline({

        onComplete: () => {

            passInput.classList.remove('input-error');

            passInput.value = "";

        }

    });

    tl.to(page2, {

        x: -12,

        duration: 0.06,

        repeat: 7,

        yoyo: true,

        ease: "power1.inOut"

    })

    .set(page2, {
        x: 0
    });

}


// ========================================
// RIPPLE CŨ
// ========================================

function createRipple(event) {

    const btn = event.currentTarget;

    const ripple =
        document.createElement('span');

    ripple.classList.add('ripple');

    const size =
        Math.max(
            btn.clientWidth,
            btn.clientHeight
        );

    const rect =
        btn.getBoundingClientRect();

    ripple.style.width =
        ripple.style.height =
        size + 'px';

    ripple.style.left =
        (
            event.clientX -
            rect.left -
            size / 2
        ) + 'px';

    ripple.style.top =
        (
            event.clientY -
            rect.top -
            size / 2
        ) + 'px';

    btn.appendChild(ripple);

    ripple.addEventListener(
        'animationend',
        () => ripple.remove()
    );

}


document
    .querySelectorAll(
        '.key-btn, .submit-btn'
    )
    .forEach(btn => {

        btn.addEventListener(
            'click',
            createRipple
        );

    });


// ========================================
// HÀM CHUYỂN PAGE 2 → PAGE 3
// DÙNG CHUNG CHO STEPPER
// ========================================

function openPage3FromStepper() {

    const activeNumber =
        document.querySelector('.stepper-number.is-active');

    const target =
        activeNumber || page2;

    const tl = gsap.timeline();

    // Khóa tương tác để tránh kéo tiếp
    page2.style.pointerEvents = "none";


    // =========================================
    // 1. SỐ 19 NHÚN NHẸ - KIỂU "ỦA TRÚNG RỒI?"
    // =========================================

    tl.to(target, {
        scale: 1.10,
        duration: 0.35,
        ease: "power2.out"
    })


    // =========================================
    // 2. NẢY NHẸ 2 NHỊP
    // =========================================

    .to(target, {
        scale: 1.22,
        duration: 0.28,
        ease: "back.out(2)"
    })

    .to(target, {
        scale: 1.12,
        duration: 0.22,
        ease: "power2.inOut"
    })


    // =========================================
    // 3. GIỮ MỘT NHỊP ĐỂ TẠO CẢM GIÁC "TRÚNG"
    // =========================================

    .to(target, {
        filter: "brightness(1.45)",
        duration: 0.45,
        ease: "sine.inOut"
    })


    // =========================================
    // 4. FLASH NHẸ
    // =========================================

    .to(target, {
        scale: 1.28,
        filter: "brightness(2)",
        duration: 0.18,
        ease: "power3.out"
    })


    // =========================================
    // 5. PAGE 2 LÙI RA SAU
    // =========================================

    .to(page2, {
        scale: 0.92,
        opacity: 0.25,
        filter: "blur(8px)",
        duration: 0.55,
        ease: "power3.inOut"
    }, "-=0.05")


    // =========================================
    // 6. BẮN CONFETTI ĐỢT 1 - KIỂU JACKPOT
    // =========================================

    .add(() => {

        confetti({
            particleCount: 180,
            spread: 110,
            startVelocity: 50,
            gravity: 0.85,
            scalar: 0.9,
            origin: {
                x: 0.5,
                y: 0.55
            }
        });

    })


    // =========================================
    // 7. GIỮ MỘT NHỊP SAU KHI TRÚNG
    // =========================================

    .to({}, {
        duration: 0.55
    })


    // =========================================
    // 8. CHUYỂN SANG PAGE 3
    // =========================================

    .add(() => {

        page2.style.display = "none";

        gsap.set(page3, {
            display: "flex",
            opacity: 0,
            scale: 1.18,
            filter: "blur(16px)"
        });

    })


    // =========================================
    // 9. PAGE 3 HIỆN RA CHẬM VÀ ÊM
    // =========================================

    .to(page3, {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: 0.9,
        ease: "expo.out"
    })


    // =========================================
    // 10. CONFETTI ĐỢT 2 - HAI BÊN
    // =========================================

    .add(() => {

        confetti({
            particleCount: 70,
            angle: 60,
            spread: 70,
            startVelocity: 50,
            origin: {
                x: 0,
                y: 0.65
            }
        });

        confetti({
            particleCount: 70,
            angle: 120,
            spread: 70,
            startVelocity: 50,
            origin: {
                x: 1,
                y: 0.65
            }
        });

    }, "-=0.45")

    // =========================================
    // 11. BỒI THÊM ĐỢT NHỎ CUỐI
    // =========================================

    .add(() => {

        confetti({
            particleCount: 70,
            spread: 90,
            startVelocity: 38,
            origin: {
                x: 0.5,
                y: 0.6
            }
        });

    }, "-=0.10");
}


// ========================================
// PAGE 2 — STEPPER
// ========================================

const stepper =
    document.getElementById(
        'birthdayStepper'
    );

const stepperTrack =
    document.getElementById(
        'stepperTrack'
    );


if (
    stepper &&
    stepperTrack
) {


    // ====================================
    // CÀI ĐẶT STEPPER
    // ====================================

    const STEP_MIN = 10;

    const STEP_MAX = 28;

    const UNLOCK_NUMBER = 19;

    const START_NUMBER = 15;


    const values =
        Array.from(

            {
                length:
                    STEP_MAX -
                    STEP_MIN +
                    1
            },

            (_, index) =>
                STEP_MIN +
                index

        );


    // ====================================
    // TẠO CÁC CON SỐ
    // ====================================

    values.forEach(
        (value) => {

            const item =
                document.createElement(
                    'div'
                );


            item.className =
                'stepper-number';


            item.textContent =
                value;


            item.dataset.value =
                value;


            stepperTrack
                .appendChild(
                    item
                );

        }
    );


    const numberItems =
        [
            ...stepperTrack
                .querySelectorAll(
                    '.stepper-number'
                )
        ];


    // ====================================
    // TRẠNG THÁI
    // ====================================

    let currentIndex =
        START_NUMBER -
        STEP_MIN;


    let dragging =
        false;


    let startX =
        0;


    let dragX =
        0;


    let unlocking =
        false;


    // ====================================
    // KHOẢNG CÁCH MỖI SỐ
    // ====================================

    function getStepWidth() {

        return (
            window.innerWidth <= 600
                ? 76
                : 92
        );

    }


    // ====================================
    // GIỚI HẠN INDEX
    // ====================================

    function clampIndex(index) {

        return Math.max(

            0,

            Math.min(

                values.length - 1,

                index

            )

        );

    }


    // ====================================
    // STYLE SỐ ĐANG ACTIVE
    // ====================================

    function paintNumbers(
        activeIndex
    ) {

        numberItems.forEach(
            (
                item,
                index
            ) => {

                const distance =
                    Math.abs(
                        index -
                        activeIndex
                    );


                item.classList.toggle(

                    'is-active',

                    distance === 0

                );


                item.classList.toggle(

                    'is-near',

                    distance === 1

                );

            }
        );

    }


    // ====================================
    // DI CHUYỂN TRACK
    // ====================================

    function moveTrack(
        index,
        extraX = 0,
        animate = false
    ) {

        const stepWidth =
            getStepWidth();


        const centeredOffset =

            -(
                index *
                stepWidth +

                stepWidth / 2
            )

            +

            extraX;


        if (animate) {


            gsap.to(
                stepperTrack,
                {

                    x:
                        centeredOffset,

                    yPercent:
                        -50,

                    duration:
                        0.38,

                    ease:
                        'power3.out',

                    overwrite:
                        true

                }
            );


        }

        else {


            gsap.set(
                stepperTrack,
                {

                    x:
                        centeredOffset,

                    yPercent:
                        -50

                }
            );

        }

    }


    // ====================================
    // PREVIEW KHI ĐANG KÉO
    // ====================================

    function previewFromDrag(
        deltaX
    ) {

        const stepWidth =
            getStepWidth();


        const previewIndex =
            clampIndex(

                Math.round(

                    currentIndex -

                    deltaX /
                    stepWidth

                )

            );


        paintNumbers(
            previewIndex
        );


        moveTrack(

            currentIndex,

            deltaX,

            false

        );

    }


    // ====================================
    // MỞ KHÓA KHI TỚI 19
    // ====================================

    function unlockStepper() {

        if (unlocking)
            return;


        unlocking =
            true;


        openPage3FromStepper();

    }


    // ====================================
    // SNAP VÀO SỐ
    // ====================================

    function snapTo(index) {

        currentIndex =
            clampIndex(
                index
            );


        dragX =
            0;


        paintNumbers(
            currentIndex
        );


        moveTrack(

            currentIndex,

            0,

            true

        );


        const value =
            values[
                currentIndex
            ];


        // =================================
        // ĐÚNG 19 → MỞ PAGE 3
        // =================================

        if (
            value ===
            UNLOCK_NUMBER
        ) {


            setTimeout(

                unlockStepper,

                320

            );

        }

    }


    // ====================================
    // BẮT ĐẦU KÉO
    // ====================================

    stepper.addEventListener(
        'pointerdown',
        (event) => {

            if (unlocking)
                return;


            dragging =
                true;


            startX =
                event.clientX;


            dragX =
                0;


            stepper.setPointerCapture(
                event.pointerId
            );


            gsap.killTweensOf(
                stepperTrack
            );

        }
    );


    // ====================================
    // ĐANG KÉO
    // ====================================

    stepper.addEventListener(
        'pointermove',
        (event) => {

            if (
                !dragging ||
                unlocking
            )
                return;


            dragX =

                event.clientX -

                startX;


            const stepWidth =
                getStepWidth();


            const minDrag =

                -(
                    values.length -
                    1 -
                    currentIndex
                )

                *

                stepWidth;


            const maxDrag =

                currentIndex *

                stepWidth;


            dragX =
                Math.max(

                    minDrag,

                    Math.min(

                        maxDrag,

                        dragX

                    )

                );


            previewFromDrag(
                dragX
            );

        }
    );


    // ====================================
    // THẢ CHUỘT
    // ====================================

    function finishDrag(
        event
    ) {

        if (
            !dragging ||
            unlocking
        )
            return;


        dragging =
            false;


        if (
            event &&
            stepper.hasPointerCapture(
                event.pointerId
            )
        ) {

            stepper
                .releasePointerCapture(
                    event.pointerId
                );

        }


        const stepWidth =
            getStepWidth();


        const targetIndex =
            clampIndex(

                Math.round(

                    currentIndex -

                    dragX /
                    stepWidth

                )

            );


        snapTo(
            targetIndex
        );

    }


    stepper.addEventListener(
        'pointerup',
        finishDrag
    );


    stepper.addEventListener(
        'pointercancel',
        finishDrag
    );


    // ====================================
    // RESPONSIVE
    // ====================================

    window.addEventListener(
        'resize',
        () => {

            moveTrack(

                currentIndex,

                0,

                false

            );

        }
    );


    // ====================================
    // TRẠNG THÁI BAN ĐẦU
    // ====================================

    paintNumbers(
        currentIndex
    );


    moveTrack(

        currentIndex,

        0,

        false

    );

}


// ========================================
// SLIDER ẢNH TRANG 1
// ========================================

const images =
    document.querySelectorAll(
        ".slide-img"
    );


gsap.set(
    ".left-img",
    {

        x: -140,

        scale: 0.85,

        opacity: 0.6

    }
);


gsap.set(
    ".center-img",
    {

        x: 0,

        scale: 1.15,

        opacity: 1

    }
);


gsap.set(
    ".right-img",
    {

        x: 140,

        scale: 0.85,

        opacity: 0.6

    }
);


function moveToCenter(
    selected
) {

    const left =
        document.querySelector(
            ".left-img"
        );


    const center =
        document.querySelector(
            ".center-img"
        );


    const right =
        document.querySelector(
            ".right-img"
        );


    // ====================================
    // HOVER ẢNH TRÁI
    // ====================================

    if (
        selected ===
        left
    ) {


        gsap.to(
            left,
            {

                x: 0,

                scale: 1.15,

                opacity: 1,

                duration: 0.7,

                ease:
                    "power2.inOut"

            }
        );


        gsap.to(
            center,
            {

                x: 140,

                scale: 0.85,

                opacity: 0.6,

                duration: 0.7,

                ease:
                    "power2.inOut"

            }
        );


        gsap.to(
            right,
            {

                x: -140,

                scale: 0.85,

                opacity: 0.6,

                duration: 0.7,

                ease:
                    "power2.inOut"

            }
        );


        setTimeout(
            () => {

                left.className =
                    "slide-img center-img";


                center.className =
                    "slide-img right-img";


                right.className =
                    "slide-img left-img";

            },

            700
        );

    }


    // ====================================
    // HOVER ẢNH PHẢI
    // ====================================

    else if (
        selected ===
        right
    ) {


        gsap.to(
            right,
            {

                x: 0,

                scale: 1.15,

                opacity: 1,

                duration: 0.7,

                ease:
                    "power2.inOut"

            }
        );


        gsap.to(
            center,
            {

                x: -140,

                scale: 0.85,

                opacity: 0.6,

                duration: 0.7,

                ease:
                    "power2.inOut"

            }
        );


        gsap.to(
            left,
            {

                x: 140,

                scale: 0.85,

                opacity: 0.6,

                duration: 0.7,

                ease:
                    "power2.inOut"

            }
        );


        setTimeout(
            () => {

                right.className =
                    "slide-img center-img";


                center.className =
                    "slide-img left-img";


                left.className =
                    "slide-img right-img";

            },

            700
        );

    }

}


images.forEach(
    image => {

        image.addEventListener(
            "mouseenter",
            () => {

                moveToCenter(
                    image
                );

            }
        );

    }
);


// ========================================
// NÚT "KHÔNG MỞ" NÉ CHUỘT
// ========================================

const noBtn =
    document.getElementById(
        "noBtn"
    );


let escapeCount =
    0;


const funnyTexts = [

    "Con bò này!!!",

    "Nố Nô",

    "Lỳ quá má",



    "Người gì mà lỳ!",

    "Lần cuối nha con bò!!"

];


noBtn.addEventListener(
    "click",
    (event) => {

        event.preventDefault();

        escapeCount++;


        noBtn.textContent =

            funnyTexts[
                Math.min(
                    escapeCount,
                    funnyTexts.length - 1
                )
            ];


        const moveX =
            Math.random() * 220 - 110;

        const moveY =
            Math.random() * 140 - 70;


        gsap.to(
            noBtn,
            {
                x: moveX,
                y: moveY,

                duration: 0.45,

                ease: "power3.out"
            }
        );

    }
);


// ========================================
// MỞ MÀN CHE LỜI CHÚC
// ========================================

const openBtn =
    document.getElementById(
        "openBtn"
    );


const messageCover =
    document.getElementById(
        "messageCover"
    );


openBtn.addEventListener(
    "click",
    () => {


        gsap.to(
            messageCover,
            {

                scale:
                    0.8,

                opacity:
                    0,

                y:
                    -50,

                duration:
                    0.7,

                ease:
                    "power3.in",

                onComplete:
                    () => {

                        messageCover
                            .style
                            .display =
                            "none";

                    }

            }
        );


        gsap.from(
            "#birthdayMessage",
            {

                scale:
                    0.8,

                opacity:
                    0,

                duration:
                    1,

                delay:
                    0.2,

                ease:
                    "back.out(1.7)"

            }
        );

    }
);


// ========================================
// GỬI Ý KIẾN NGƯỜI DÙNG
// ========================================

const feedbackForm =
    document.getElementById(
        'feedbackForm'
    );


const feedbackText =
    document.getElementById(
        'feedbackText'
    );


const feedbackSubmit =
    document.getElementById(
        'feedbackSubmit'
    );


const feedbackThanks =
    document.getElementById(
        'feedbackThanks'
    );


const feedbackError =
    document.getElementById(
        'feedbackError'
    );


feedbackForm.addEventListener(
    'submit',
    (event) => {


        event.preventDefault();


        const message =
            feedbackText
                .value
                .trim();


        if (!message)
            return;


        feedbackError
            .style
            .display =
            "none";


        feedbackSubmit
            .disabled =
            true;


        feedbackSubmit
            .textContent =
            "Đang gửi...";


        fetch(
            'https://formsubmit.co/ajax/lntthien.rhm25@gmail.com',
            {

                method:
                    'POST',

                headers: {

                    'Content-Type':
                        'application/json',

                    'Accept':
                        'application/json'

                },

                body:
                    JSON.stringify({

                        _subject:
                            'Có ý kiến mới từ trang sinh nhật 🎂',

                        'Ý kiến':
                            message

                    })

            }
        )


        .then(
            (res) => {

                if (!res.ok)
                    throw new Error(
                        'send failed'
                    );

                return res.json();

            }
        )


        .then(
            () => {


                gsap.to(
                    feedbackForm,
                    {

                        opacity:
                            0,

                        y:
                            -8,

                        duration:
                            0.35,

                        ease:
                            "power2.in",

                        onComplete:
                            () => {


                                feedbackForm
                                    .style
                                    .display =
                                    "none";


                                feedbackThanks
                                    .style
                                    .display =
                                    "block";


                                gsap.from(
                                    feedbackThanks,
                                    {

                                        opacity:
                                            0,

                                        y:
                                            10,

                                        duration:
                                            0.5,

                                        ease:
                                            "back.out(1.7)"

                                    }
                                );

                            }

                    }
                );

            }
        )


        .catch(
            () => {


                feedbackSubmit
                    .disabled =
                    false;


                feedbackSubmit
                    .textContent =
                    "Gửi";


                feedbackError
                    .style
                    .display =
                    "block";


                gsap.from(
                    feedbackError,
                    {

                        opacity:
                            0,

                        y:
                            -6,

                        duration:
                            0.4,

                        ease:
                            "power2.out"

                    }
                );

            }
        );

    }
);