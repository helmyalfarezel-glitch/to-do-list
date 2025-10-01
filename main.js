// const  tombol = document.getElementById("ubahteks")
// const judul = document.getElementById("judul")

// tombol.addEventListener("click", function() {
//     judul.innerText = "judul diubah";
//     judul.style.color = "green";
// });

const namainput = document.getElementById("namainput")
const tombol = document.getElementById("tombolsapa")
const hasil = document.getElementById("hasilsapa")

tombol.addEventListener("click", function(){
    const nama = namainput.value.trim();
    if (nama === "") {
        hasil.innerText = "Isi dulu dong namanya";
        hasil.style.color = "red"
    } else {
        hasil.innerText = `Halo, ${nama} senang bertemu denganmu`;
        hasil.style.color = "green";
    }
})

// const taskinput = document.getElementById("taskinput")
// const tambah = document.getElementById("tambahBtn")
// const tasklist = document.getElementById("tasklist")

// tambah.addEventListener("click", function() {
//     const tugas = taskinput.value.trim();
//     if (tugas === "") return;

//     const item = document.createElement("li")
//     item.innerText = tugas;

//     item.addEventListener("click",function () {
//         item.classList.toggle("selesai");
//     });

//     item.addEventListener("dblclick", function() {
//         tasklist.removeChild(item);
//     });

//     tasklist.appendChild(item);
//     taskinput.value ="";
// });

const taskinput = document.getElementById("taskinput")
const tambah = document.getElementById("tambahBtn")
const tasklist = document.getElementById("tasklist")
const tanggalsekarang = document.getElementById("tanggalsekarang");

let tasks = [];

const sekarang = new Date();
const formatTanggalheader = sekarang.toLocaleDateString("id-ID", {
    weekday : "long",
    year : "numeric",
    month : "long",
    day : "numeric"
})

tanggalsekarang.innerText = `hari ini : ${formatTanggalheader}`;  

window.addEventListener("load", function() {
    const saved = localStorage.getItem("tasks");
    if (saved) {
        tasks = JSON.parse(saved);
        tasks.forEach(tugas => renderTask(tugas));
    }            
        });

    tambah.addEventListener("click", function() {
        const teks = taskinput.value.trim();
        if (teks === "") return;

        const tugas = { text: teks, done: false, tanggal: new Date()};
        tasks.push(tugas);
        saveTasks();
        renderTask(tugas);
        taskinput.value = "";
    });

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }

    function renderTask(tugas) {
        const item = document.createElement("li");
        
        const formatTanggaltugas = tugas.tanggal
        ? new Date(tugas.tanggal).toLocaleDateString("id-ID", {
            weekday : "long",
            year : "numeric",
            month : "long",
            day : "numeric"
        })
        : "";

        item.innerText = `${tugas.text} -    ${formatTanggaltugas}`;
        item.className ="bg-gray-50 border border-gray-300 rounded-md px-4 py-2 flex justify-between items-center cursor-pointer hover:bg-green-100 transition"
    

    item.addEventListener("click", function () {
        item.classList.toggle("line-through");
        item.classList.toggle("text-gray-400");
        tugas.done = !tugas.done;
        saveTasks();
    });

    item.addEventListener("dblclick", function () {
        tasklist.removeChild(item);
        tasks = tasks.filter(t => t !== tugas);
        saveTasks();
    });

    tasklist.appendChild(item);
}

const hapusSemua = document.getElementById("hapusSemua")

hapusSemua.addEventListener("click", function() {
    if (confirm("yakin ingin menghapus semua?")) {
        tasks = [];
        saveTasks();
        tasklist.innerHTML ="";
    }
})

    

