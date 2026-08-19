document.addEventListener("DOMContentLoaded", () => {


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const searchInput =
        document.getElementById("hardwareSearch");

    const filterButtons =
        document.querySelectorAll(".hardware-filter");

    const cards =
        document.querySelectorAll(".hardware-card");

    const noResults =
        document.getElementById("hardwareNoResults");


    /* =====================================================
       FILTER SYSTEM
    ===================================================== */

    let activeCategory = "all";


    function filterCards() {

        const searchTerm =
            searchInput.value
                .toLowerCase()
                .trim();

        let visibleCards = 0;


        cards.forEach(card => {

            const category =
                card.dataset.category;

            const component =
                card.dataset.component;


            const text =
                card.textContent
                    .toLowerCase();


            const matchesSearch =
                text.includes(searchTerm);


            const matchesCategory =
                activeCategory === "all" ||
                category === activeCategory;


            if (
                matchesSearch &&
                matchesCategory
            ) {

                card.style.display = "";

                visibleCards++;


                setTimeout(() => {

                    card.classList.add(
                        "show-card"
                    );

                }, 30);

            }

            else {

                card.style.display = "none";

                card.classList.remove(
                    "show-card"
                );

            }

        });


        noResults.classList.toggle(
            "visible",
            visibleCards === 0
        );

    }


    /* SEARCH */

    searchInput.addEventListener(
        "input",
        filterCards
    );

    /* =====================================================
       HARDWARE INFORMATION
    ===================================================== */

    const hardwareData = {


        /* =================================================
           01 CPU
        ================================================= */

        cpu: {

            name: "CPU",

            number: "COMPONENT 01",

            category: "PROCESSING",

            subtitle:
                "Central Processing Unit",

            image:
                "images/cpu.png",

            description:
                "The CPU is the main processor of a computer. It interprets instructions and performs calculations required by programs and the operating system.",

            function:
                "Processes instructions, performs calculations, and controls many of the computer's operations.",

            tip:
                "Keep the CPU cooling system clean and make sure airflow is not blocked."

        },


        /* =================================================
           02 GPU
        ================================================= */

        gpu: {

            name: "GPU",

            number: "COMPONENT 02",

            category: "GRAPHICS",

            subtitle:
                "Graphics Processing Unit",

            image:
                "images/gpu.jpg",

            description:
                "The GPU processes images, videos, and graphics. It is especially important for gaming, editing, design, and 3D applications.",

            function:
                "Processes and renders graphical information for display.",

            tip:
                "Keep the GPU and its cooling fans free from dust."

        },


        /* =================================================
           03 RAM
        ================================================= */

        ram: {

            name: "RAM",

            number: "COMPONENT 03",

            category: "MEMORY",

            subtitle:
                "Random Access Memory",

            image:
                "images/ram.jpg",

            description:
                "RAM temporarily stores data that the computer is currently using, helping applications run smoothly.",

            function:
                "Provides temporary working memory for active programs and processes.",

            tip:
                "Handle RAM modules carefully and keep their contacts clean."

        },


        /* =================================================
           04 MOTHERBOARD
        ================================================= */

        motherboard: {

            name: "Motherboard",

            number: "COMPONENT 04",

            category: "FOUNDATION",

            subtitle:
                "Main Circuit Board",

            image:
                "images/motherboard.jpg",

            description:
                "The motherboard connects the major components of a computer and allows them to communicate with each other.",

            function:
                "Provides connections between the CPU, RAM, storage, expansion cards, and other hardware.",

            tip:
                "Keep the motherboard clean and inspect connections during maintenance."

        },


        /* =================================================
           05 SSD
        ================================================= */

        ssd: {

            name: "SSD",

            number: "COMPONENT 05",

            category: "STORAGE",

            subtitle:
                "Solid State Drive",

            image:
                "images/ssd.jpg",

            description:
                "An SSD is a storage device that uses flash memory to store files, applications, and the operating system.",

            function:
                "Stores data while providing fast access to files and applications.",

            tip:
                "Maintain sufficient free storage space and avoid physical damage."

        },


        /* =================================================
           06 HDD
        ================================================= */

        hdd: {

            name: "HDD",

            number: "COMPONENT 06",

            category: "STORAGE",

            subtitle:
                "Hard Disk Drive",

            image:
                "images/hdd.jpg",

            description:
                "An HDD stores data using magnetic disks and mechanical components.",

            function:
                "Provides long-term storage for files, applications, and operating systems.",

            tip:
                "Avoid dropping or physically shaking an HDD while it is operating."

        },


        /* =================================================
           07 PSU
        ================================================= */

        psu: {

            name: "PSU",

            number: "COMPONENT 07",

            category: "POWER",

            subtitle:
                "Power Supply Unit",

            image:
                "images/power supply.jpg",

            description:
                "The Power Supply Unit converts electrical power from an outlet into the voltages required by the computer's internal components.",

            function:
                "Supplies stable electrical power to the motherboard, drives, graphics card, and other components.",

            tip:
                "Keep the PSU vents clear and make sure the power cables are properly connected."

        },


        /* =================================================
           08 CPU COOLER
        ================================================= */

        cpucooler: {

            name: "CPU Cooler",

            number: "COMPONENT 08",

            category: "COOLING",

            subtitle:
                "Processor Cooling System",

            image:
                "images/cooler.jpg",

            description:
                "A CPU cooler removes heat produced by the processor while the computer is operating.",

            function:
                "Transfers heat away from the CPU and helps maintain a safe operating temperature.",

            tip:
                "Clean the cooler and fan regularly and make sure it is securely mounted."

        },


        /* =================================================
           09 CASE FAN
        ================================================= */

        casefan: {

            name: "Case Fan",

            number: "COMPONENT 09",

            category: "COOLING",

            subtitle:
                "Airflow and Cooling",

            image:
                "images/case fan.jpg",

            description:
                "Case fans move air through the computer case to help remove heat from internal components.",

            function:
                "Improves airflow and helps maintain suitable temperatures inside the computer case.",

            tip:
                "Remove dust from the fan blades and make sure the airflow path is not blocked."

        },


        /* =================================================
           10 COMPUTER CASE
        ================================================= */

        computercase: {

            name: "Computer Case",

            number: "COMPONENT 10",

            category: "PROTECTION",

            subtitle:
                "PC Chassis",

            image:
                "images/computer case.jpg",

            description:
                "The computer case houses and protects the internal components of a computer.",

            function:
                "Provides physical protection, component mounting points, and organized airflow.",

            tip:
                "Keep the inside of the case clean and maintain proper airflow."

        },


        /* =================================================
           11 NETWORK CARD
        ================================================= */

        networkcard: {

            name: "Network Card",

            number: "COMPONENT 11",

            category: "NETWORKING",

            subtitle:
                "Network Interface Card",

            image:
                "images/nic.jpg",

            description:
                "A Network Interface Card allows a computer to connect to a wired network.",

            function:
                "Provides network communication between the computer and other devices.",

            tip:
                "Check the network cable and connection if the computer cannot access the network."

        },


        /* =================================================
           12 SOUND CARD
        ================================================= */

        soundcard: {

            name: "Sound Card",

            number: "COMPONENT 12",

            category: "AUDIO",

            subtitle:
                "Audio Processing Hardware",

            image:
                "images/sound card.jpg",

            description:
                "A sound card processes audio signals and allows a computer to produce and record sound.",

            function:
                "Handles audio input and output between the computer and connected audio devices.",

            tip:
                "Keep audio ports clean and check the correct audio device settings when troubleshooting."

        },


        /* =================================================
           13 WIFI ADAPTER
        ================================================= */

        wifiadapter: {

            name: "Wi-Fi Adapter",

            number: "COMPONENT 13",

            category: "NETWORKING",

            subtitle:
                "Wireless Network Adapter",

            image:
                "images/wifi adapter.jpg",

            description:
                "A Wi-Fi adapter allows a computer to connect to wireless networks without using a wired Ethernet connection.",

            function:
                "Provides wireless network communication.",

            tip:
                "Check the adapter connection and make sure the appropriate wireless driver is installed."

        },


        /* =================================================
           14 OPTICAL DRIVE
        ================================================= */

        opticaldrive: {

            name: "Optical Drive",

            number: "COMPONENT 14",

            category: "STORAGE",

            subtitle:
                "CD and DVD Drive",

            image:
                "images/optical drive.jpg",

            description:
                "An optical drive reads or writes information using optical discs such as CDs and DVDs.",

            function:
                "Reads and, on supported drives, writes data to optical discs.",

            tip:
                "Keep discs and the drive's optical surface clean and free from scratches or dust."

        },


        /* =================================================
           15 CMOS BATTERY
        ================================================= */

        cmosbattery: {

            name: "CMOS Battery",

            number: "COMPONENT 15",

            category: "FOUNDATION",

            subtitle:
                "Motherboard Battery",

            image:
                "images/cmos battery.jpg",

            description:
                "The CMOS battery provides power that helps maintain certain motherboard settings when the computer is turned off.",

            function:
                "Helps maintain system settings such as the date and time.",

            tip:
                "Replace the battery when the system repeatedly loses its date, time, or certain BIOS settings."

        },


        /* =================================================
           16 BIOS / UEFI
        ================================================= */

        biosuefi: {

            name: "BIOS / UEFI",

            number: "COMPONENT 16",

            category: "FIRMWARE",

            subtitle:
                "System Firmware",

            image:
                "images/bios chip.jpg",

            description:
                "BIOS or UEFI firmware initializes hardware and helps start the computer before the operating system loads.",

            function:
                "Initializes hardware and provides the firmware environment used during system startup.",

            tip:
                "Do not interrupt firmware updates and only change BIOS or UEFI settings when necessary."

        },


        /* =================================================
           17 EXPANSION CARD
        ================================================= */

        expansioncard: {

            name: "Expansion Card",

            number: "COMPONENT 17",

            category: "EXPANSION",

            subtitle:
                "Hardware Expansion Device",

            image:
                "images/expansion cards.jpg",

            description:
                "An expansion card adds specific capabilities or features to a computer through an expansion slot.",

            function:
                "Adds hardware functionality such as graphics, networking, audio, or other features.",

            tip:
                "Turn off and unplug the computer before installing or removing an expansion card."

        },


        /* =================================================
           18 PCIe
        ================================================= */

        pcie: {

            name: "PCIe",

            number: "COMPONENT 18",

            category: "EXPANSION",

            subtitle:
                "Peripheral Component Interconnect Express",

            image:
                "images/pcie.jpg",

            description:
                "PCIe is a high-speed expansion interface used to connect compatible hardware devices to a motherboard.",

            function:
                "Provides high-speed communication between the motherboard and compatible expansion devices.",

            tip:
                "Make sure expansion cards are properly seated in the correct PCIe slot."

        },


        /* =================================================
           19 SATA CABLE
        ================================================= */

        satacable: {

            name: "SATA Cable",

            number: "COMPONENT 19",

            category: "CONNECTIVITY",

            subtitle:
                "Storage Data Cable",

            image:
                "images/sata cable.jpg",

            description:
                "A SATA cable connects compatible storage devices such as HDDs and SATA SSDs to the motherboard.",

            function:
                "Transfers data between SATA storage devices and the motherboard.",

            tip:
                "Check both ends of the cable if a SATA storage device is not detected."

        },


        /* =================================================
           20 POWER CONNECTORS
        ================================================= */

        powerconnectors: {

            name: "Power Connectors",

            number: "COMPONENT 20",

            category: "POWER",

            subtitle:
                "PSU Component Connectors",

            image:
                "images/power connectors.jpg",

            description:
                "Power connectors carry electrical power from the PSU to compatible computer components.",

            function:
                "Deliver the required electrical power to components such as the motherboard, CPU, GPU, and storage devices.",

            tip:
                "Make sure each connector is fully seated and connected to the correct component."

        }

    };



    /* =====================================================
       COMPONENT ORDER
    ===================================================== */

    const componentOrder = [

        "cpu",
        "gpu",
        "ram",
        "motherboard",
        "ssd",
        "hdd",
        "psu",
        "cpucooler",
        "casefan",
        "computercase",
        "networkcard",
        "soundcard",
        "wifiadapter",
        "opticaldrive",
        "cmosbattery",
        "biosuefi",
        "expansioncard",
        "pcie",
        "satacable",
        "powerconnectors"

    ];


    let currentComponentIndex = 0;



    /* =====================================================
       MODAL ELEMENTS
    ===================================================== */

    const modal =
        document.getElementById(
            "hardwareModal"
        );


    const modalOverlay =
        document.getElementById(
            "hardwareModalOverlay"
        );


    const modalClose =
        document.getElementById(
            "hardwareModalClose"
        );


    const modalNext =
        document.getElementById(
            "hardwareModalNext"
        );


    const modalImage =
        document.getElementById(
            "modalHardwareImage"
        );


    const modalCategory =
        document.getElementById(
            "modalHardwareCategory"
        );


    const modalNumber =
        document.getElementById(
            "modalHardwareNumber"
        );


    const modalName =
        document.getElementById(
            "modalHardwareName"
        );


    const modalSubtitle =
        document.getElementById(
            "modalHardwareSubtitle"
        );


    const modalDescription =
        document.getElementById(
            "modalHardwareDescription"
        );


    const modalFunction =
        document.getElementById(
            "modalHardwareFunction"
        );


    const modalTip =
        document.getElementById(
            "modalHardwareTip"
        );



    /* =====================================================
       DISPLAY HARDWARE DATA
    ===================================================== */

    function displayHardware(
        componentKey
    ) {

        const data =
            hardwareData[componentKey];


        if (!data) {

            console.warn(
                "Hardware component not found:",
                componentKey
            );

            return;

        }


        modalImage.src =
            data.image;

        modalImage.alt =
            data.name;


        modalCategory.textContent =
            data.category;


        modalNumber.textContent =
            data.number;


        modalName.textContent =
            data.name;


        modalSubtitle.textContent =
            data.subtitle;


        modalDescription.textContent =
            data.description;


        modalFunction.textContent =
            data.function;


        modalTip.textContent =
            data.tip;

    }



    /* =====================================================
       OPEN MODAL
    ===================================================== */

    function openHardwareModal(
        componentKey
    ) {

        const index =
            componentOrder.indexOf(
                componentKey
            );


        if (index !== -1) {

            currentComponentIndex =
                index;

        }


        displayHardware(
            componentKey
        );


        modal.classList.add(
            "active"
        );


        document.body.style.overflow =
            "hidden";

    }



    /* =====================================================
       EXPLORE BUTTONS
    ===================================================== */

    document
        .querySelectorAll(
            ".hardware-explore-btn"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const card =
                        button.closest(
                            ".hardware-card"
                        );


                    if (!card) return;


                    const componentKey =
                        card.dataset.component;


                    openHardwareModal(
                        componentKey
                    );

                }
            );

        });



    /* =====================================================
       NEXT COMPONENT
    ===================================================== */

    modalNext.addEventListener(
        "click",
        () => {

            currentComponentIndex++;


            if (
                currentComponentIndex >=
                componentOrder.length
            ) {

                currentComponentIndex = 0;

            }


            const nextComponent =
                componentOrder[
                    currentComponentIndex
                ];


            displayHardware(
                nextComponent
            );

        }
    );



    /* =====================================================
       CLOSE MODAL
    ===================================================== */

    function closeHardwareModal() {

        modal.classList.remove(
            "active"
        );


        document.body.style.overflow =
            "";

    }


    modalClose.addEventListener(
        "click",
        closeHardwareModal
    );


    modalOverlay.addEventListener(
        "click",
        closeHardwareModal
    );



    /* =====================================================
       ESC KEY
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                modal.classList.contains(
                    "active"
                )
            ) {

                closeHardwareModal();

            }

        }
    );



    /* =====================================================
       INITIAL CARD ANIMATION
    ===================================================== */

    cards.forEach(
        (card, index) => {

            setTimeout(
                () => {

                    card.classList.add(
                        "show-card"
                    );

                },

                index * 50

            );

        }
    );


});