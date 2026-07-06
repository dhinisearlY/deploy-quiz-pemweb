// Mengambil elemen HTML
const form = document.getElementById('adat-form');
const namaInput = document.getElementById('nama-acara');
const daerahInput = document.getElementById('daerah');
const deskripsiInput = document.getElementById('deskripsi');
const tableBody = document.getElementById('data-table-body');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const editIndexInput = document.getElementById('edit-index');

// Data awal jika localStorage kosong
const dataAwal = [
    {
        nama: "Tepuk Tepung Tawar",
        daerah: "Riau",
        deskripsi: "Ritual adat sebagai bentuk rasa syukur dan pemberian doa restu kepada seseorang yang sedang memiliki hajat."
    },
    {
        nama: "Petang Megang",
        daerah: "Pekanbaru, Riau",
        deskripsi: "Tradisi mandi balimau atau membersihkan diri yang dilakukan sehari menjelang masuknya bulan suci Ramadan."
    }
];

// Fungsi mengambil data dari localStorage
function getData() {
    let data = localStorage.getItem('acaraAdat');
    if (data) {
        return JSON.parse(data);
    } else {
        // Masukkan data awal jika belum ada data sama sekali
        localStorage.setItem('acaraAdat', JSON.stringify(dataAwal));
        return dataAwal;
    }
}

// Fungsi menyimpan data ke localStorage
function saveData(data) {
    localStorage.setItem('acaraAdat', JSON.stringify(data));
}

// Fungsi Read: Menampilkan data ke tabel
function renderTable() {
    const data = getData();
    tableBody.innerHTML = ''; // Kosongkan tabel dulu

    data.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${item.nama}</strong></td>
            <td>${item.daerah}</td>
            <td>${item.deskripsi}</td>
            <td>
                <button class="btn-edit" onclick="editData(${index})">Edit</button>
                <button class="btn-delete" onclick="deleteData(${index})">Hapus</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// Fungsi Create & Update: Menangani submit form
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Mencegah halaman refresh

    const data = getData();
    const index = parseInt(editIndexInput.value);

    const newData = {
        nama: namaInput.value,
        daerah: daerahInput.value,
        deskripsi: deskripsiInput.value
    };

    if (index === -1) {
        // Create (Tambah data baru)
        data.push(newData);
    } else {
        // Update (Ubah data yang ada)
        data[index] = newData;
        resetForm(); // Kembalikan form ke mode tambah
    }

    saveData(data);
    renderTable();
    form.reset(); // Kosongkan input
});

// Fungsi Edit: Mengisi form dengan data yang akan diubah
function editData(index) {
    const data = getData();
    const item = data[index];

    namaInput.value = item.nama;
    daerahInput.value = item.daerah;
    deskripsiInput.value = item.deskripsi;
    
    editIndexInput.value = index;
    formTitle.textContent = "Edit Acara Adat";
    submitBtn.textContent = "Update Data";
    cancelBtn.style.display = "inline-block";
    
    // Scroll ke atas agar form terlihat
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Fungsi Batal Edit
cancelBtn.addEventListener('click', resetForm);

function resetForm() {
    form.reset();
    editIndexInput.value = "-1";
    formTitle.textContent = "Tambah Acara Adat";
    submitBtn.textContent = "Simpan Data";
    cancelBtn.style.display = "none";
}

// Fungsi Delete: Menghapus data
function deleteData(index) {
    const konfirmasi = confirm("Apakah Anda yakin ingin menghapus acara adat ini?");
    if (konfirmasi) {
        const data = getData();
        data.splice(index, 1); // Hapus 1 elemen pada index tersebut
        saveData(data);
        renderTable();
        
        // Jika sedang mengedit data yang dihapus, reset form
        if (parseInt(editIndexInput.value) === index) {
            resetForm();
        }
    }
}

// Tampilkan data saat halaman pertama kali dimuat
renderTable();