const canvas = document.getElementById("spinnerCanvas");
const ctx = canvas.getContext("2d");

const spinButton = document.getElementById("spinButton");
const foodInput = document.getElementById("foodInput");
const foodDefaultPrice = document.getElementById("foodDefaultPrice");
const addButton = document.getElementById("addButton");
const foodList = document.getElementById("foodList");
const resetButton = document.getElementById("resetButton");

const result = document.getElementById("result");
const resultText = document.getElementById("resultText");

const foodDate = document.getElementById("foodDate");
const foodPrice = document.getElementById("foodPrice");
const foodNote = document.getElementById("foodNote");
const saveExpenseButton = document.getElementById("saveExpenseButton");

const expenseList = document.getElementById("expenseList");
const totalExpense = document.getElementById("totalExpense");

//inpt data makanan

const defaultFoods = [
    {
        nama: "Bakso",
        harga: 15000
    },
    {
        nama: "Sate",
        harga: 20000
    },
    {
        nama: "Mie Ayam",
        harga: 13000
    },
    {
        nama: "Nasi Goreng",
        harga: 15000
    },
    {
        nama: "Ayam Geprek",
        harga: 12000
    },
    {
        nama: "Seblak",
        harga: 10000
    },
    {
        nama: "Pecel",
        harga: 10000
    },
    {
        nama: "Soto",
        harga: 14000
    }
];

let foods = JSON.parse(
    localStorage.getItem("foodMenus")
) || [...defaultFoods];

let expenses = JSON.parse(
    localStorage.getItem("foodExpenses")
) || [];

let currentRotation = 0;
let spinning = false;


//warna spinner

const colors = [
    "#d78ca3",
    "#FB9590",
    "#E8757D",
    "#DC586D",
    "#C24762",
    "#A33757",
    "#852E4E",
    "#5E2845"
];

//rupiah

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(number);
}


//hari ini

function setTodayDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    foodDate.value = `${year}-${month}-${day}`;
}

//spinner
function drawSpinner() {

    const size = canvas.width;
    const center = size / 2;
    const radius = center - 5;

    const slice = (Math.PI * 2) / foods.length;

    ctx.clearRect(0, 0, size, size);

    foods.forEach((food, index) => {

        const startAngle = index * slice;
        const endAngle = startAngle + slice;

        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(
            center,
            center,
            radius,
            startAngle,
            endAngle
        );
        ctx.closePath();

        ctx.fillStyle = colors[index % colors.length];
        ctx.fill();

        ctx.strokeStyle = "#4A4A4A";
        ctx.lineWidth = 3;
        ctx.stroke();


        //font makanan
        ctx.save();

        ctx.translate(center, center);

        ctx.rotate(
            startAngle + slice / 2
        );

        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 17px Arial";

        let text = food.nama;

        if (text.length > 14) {
            text = text.substring(0, 13) + "...";
        }

        ctx.fillText(
            text,
            radius - 18,
            0
        );

        ctx.restore();
    });


    //spinner lingkaran
    ctx.beginPath();

    ctx.arc(
        center,
        center,
        45,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#FFFDF9";
    ctx.fill();

    ctx.strokeStyle = "#ddd";
    ctx.lineWidth = 3;
    ctx.stroke();


    //font PUTAR
    ctx.fillStyle = "#ea580c";
    ctx.font = "bold 15px Arial";

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(
        "PUTAR",
        center,
        center
    );
}


//DAFTAR MAKANAN


function renderFoodList() {

    foodList.innerHTML = "";

    foods.forEach((food, index) => {

        const li = document.createElement("li");

        const info = document.createElement("div");

        info.innerHTML = `
            <strong>${index + 1}. ${food.nama}</strong>
            <br>
            <small>${formatRupiah(food.harga)}</small>
        `;


        const deleteButton =
            document.createElement("button");

        deleteButton.textContent = "Hapus";

        deleteButton.className =
            "delete-button";


        deleteButton.addEventListener(
            "click",
            () => {

                if (foods.length <= 2) {

                    alert(
                        "Minimal harus ada 2 makanan."
                    );

                    return;
                }

                foods.splice(index, 1);

                localStorage.setItem(
                    "foodMenus",
                    JSON.stringify(foods)
                );

                drawSpinner();
                renderFoodList();
            }
        );


        li.appendChild(info);
        li.appendChild(deleteButton);

        foodList.appendChild(li);
    });
}

//SPINNER

function spin() {

    if (spinning || foods.length < 2) {
        return;
    }

    spinning = true;
    spinButton.disabled = true;
    result.classList.add("hidden");


    //Pilih makanan secara acak
    const selectedIndex =
        Math.floor(Math.random() * foods.length);


    //Besar sudut setiap bagian spinner
    const slice =
        360 / foods.length;


    //Posisi tengah bagian makanan yang dipilih
    const foodAngle =
        selectedIndex * slice + (slice / 2);


    /*
        Pointer berada di posisi ATAS.
        Posisi atas = -90 derajat.

        Jadi kita hitung berapa derajat
        spinner harus diputar agar makanan
        yang dipilih tepat berada di pointer.
    */

    const targetAngle =
        -90 - foodAngle;


    //tambah beberapa putaran penuh
    const extraSpins =
        5 + Math.floor(Math.random() * 3);


    let rotationDifference =
        targetAngle - currentRotation;

    rotationDifference =
        ((rotationDifference % 360) + 360) % 360;


    const finalRotation =
        currentRotation +
        extraSpins * 360 +
        rotationDifference;


    const startRotation =
        currentRotation;


    const duration = 4500;

    const startTime =
        performance.now();


    function animate(time) {

        const elapsed =
            time - startTime;


        const progress =
            Math.min(
                elapsed / duration,
                1
            );


        //Efek perlambatan
        const eased =
            1 - Math.pow(
                1 - progress,
                4
            );


        currentRotation =
            startRotation +
            (
                finalRotation -
                startRotation
            ) * eased;


        canvas.style.transform =
            `rotate(${currentRotation}deg)`;


        if (progress < 1) {

            requestAnimationFrame(animate);

        } else {

            currentRotation =
                finalRotation % 360;

            const selectedFood =
                foods[selectedIndex];

            resultText.textContent =
                selectedFood.nama;

            foodPrice.value =
                selectedFood.harga;

            setTodayDate();

            foodNote.value = "";

            result.classList.remove(
                "hidden"
            );


            spinning = false;
            spinButton.disabled = false;
        }
    }


    requestAnimationFrame(animate);
}

//TAMBAH MAKANAN


function addFood() {

    const food =
        foodInput.value.trim();


    const price =
        Number(
            foodDefaultPrice.value
        );


    if (!food) {

        alert(
            "Masukkan nama makanan terlebih dahulu."
        );

        foodInput.focus();

        return;
    }


    if (
        !price ||
        price <= 0
    ) {

        alert(
            "Masukkan harga makanan yang benar."
        );

        foodDefaultPrice.focus();

        return;
    }


    //cek makanan yang sama
    const alreadyExists =
        foods.some(
            item =>
                item.nama.toLowerCase() ===
                food.toLowerCase()
        );


    if (alreadyExists) {

        alert(
            "Makanan tersebut sudah ada."
        );

        return;
    }

    //add makanan
    foods.push({
        nama: food,
        harga: price
    });

    localStorage.setItem(
        "foodMenus",
        JSON.stringify(foods)
    );

    foodInput.value = "";
    foodDefaultPrice.value = "";

    drawSpinner();
    renderFoodList();

    foodInput.focus();
}



//SIMPAN PENGELUARAN


function saveExpense() {

    const foodName =
        resultText.textContent;


    const date =
        foodDate.value;


    const price =
        Number(
            foodPrice.value
        );


    const note =
        foodNote.value.trim();


    if (
        !foodName ||
        foodName === "-"
    ) {

        alert(
            "Silakan putar spinner terlebih dahulu."
        );

        return;
    }


    if (!date) {

        alert(
            "Silakan pilih tanggal makan."
        );

        return;
    }


    if (
        !price ||
        price <= 0
    ) {

        alert(
            "Masukkan harga makanan."
        );

        return;
    }


    const expense = {

        id: Date.now(),

        makanan: foodName,

        tanggal: date,

        harga: price,

        catatan: note

    };


    expenses.push(expense);

    localStorage.setItem(
        "foodExpenses",
        JSON.stringify(expenses)
    );


    renderExpenses();


    alert(
        "Pengeluaran berhasil disimpan!"
    );


    foodNote.value = "";
}


//RIWAYAT PENGELUARAN


function renderExpenses() {

    expenseList.innerHTML = "";


    if (expenses.length === 0) {

        expenseList.innerHTML = `
            <p class="empty-expense">
                Belum ada catatan pengeluaran.
            </p>
        `;

        totalExpense.textContent =
            "Rp0";

        return;
    }

    const sortedExpenses =
        [...expenses].reverse();


    sortedExpenses.forEach(
        expense => {

            const item =
                document.createElement("div");


            item.className =
                "expense-item";


            item.innerHTML = `

                <div class="expense-info">

                    <strong>
                        ${expense.makanan}
                    </strong>

                    <span>
                        📅 ${formatDate(
                            expense.tanggal
                        )}
                    </span>

                    ${
                        expense.catatan
                        ? `
                            <span>
                                📝 ${expense.catatan}
                            </span>
                        `
                        : ""
                    }

                </div>


                <div class="expense-price">

                    <strong>
                        ${formatRupiah(
                            expense.harga
                        )}
                    </strong>

                    <button
                        class="delete-expense"
                        onclick="deleteExpense(${expense.id})"
                    >
                        🗑️
                    </button>

                </div>

            `;


            expenseList.appendChild(item);
        }
    );


    calculateTotal();
}



//FORMAT TANGGAL


function formatDate(dateString) {

    const date =
        new Date(
            dateString + "T00:00:00"
        );


    return date.toLocaleDateString(
        "id-ID",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    );
}



//TOTAL PENGELUARAN


function calculateTotal() {

    const total =
        expenses.reduce(
            (sum, expense) =>
                sum + Number(expense.harga),
            0
        );


    totalExpense.textContent =
        formatRupiah(total);
}


//delete PENGELUARAN


function deleteExpense(id) {

    const confirmation =
        confirm(
            "Hapus catatan pengeluaran ini?"
        );


    if (!confirmation) {
        return;
    }


    expenses =
        expenses.filter(
            expense =>
                expense.id !== id
        );


    localStorage.setItem(
        "foodExpenses",
        JSON.stringify(expenses)
    );


    renderExpenses();
}

//reset makanan

function resetFoods() {

    const confirmation =
        confirm(
            "Kembalikan daftar makanan ke menu awal?"
        );


    if (!confirmation) {
        return;
    }


    foods = [...defaultFoods];

    localStorage.setItem(
        "foodMenus",
        JSON.stringify(foods)
    );

    currentRotation = 0;

    canvas.style.transform = "rotate(0deg)";

    result.classList.add("hidden");

    foodPrice.value = "";
    foodNote.value = "";

    drawSpinner();
    renderFoodList();
}


spinButton.addEventListener(
    "click",
    spin
);


addButton.addEventListener(
    "click",
    addFood
);


saveExpenseButton.addEventListener(
    "click",
    saveExpense
);


resetButton.addEventListener(
    "click",
    resetFoods
);


//enter nama makanan
foodInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {
            addFood();
        }

    }
);


//enter harga
foodDefaultPrice.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {
            addFood();
        }

    }
);

setTodayDate();

drawSpinner();

renderFoodList();

renderExpenses();