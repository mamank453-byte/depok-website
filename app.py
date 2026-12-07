from flask import Flask, render_template, request, jsonify
from urllib.parse import quote
from urllib.request import Request, urlopen
import json

app = Flask(__name__)

# Rute SPA yang valid agar refresh halaman atau akses langsung tetap menampilkan portal
SPA_ROUTES = {
    "home": "/",
    "sejarah": "/sejarah",
    "profil": "/profil",
    "wisata": "/wisata",
    "kuliner": "/kuliner",
    "pendidikan": "/pendidikan",
    "galeri": "/galeri",
    "peta": "/peta",
    "sitemap": "/sitemap",
}

DESTINATIONS = [
    {
        "id": "situ-pengasinan",
        "name": "Situ Pengasinan",
        "category": "Alam",
        "description": "Situ dan ruang rekreasi warga di kawasan Pengasinan, Sawangan. Area ini dikenal untuk menikmati suasana air, kuliner tepi situ, dan kegiatan santai keluarga.",
        "detail": "Situ Pengasinan merupakan salah satu danau alami (situ) di wilayah barat Kota Depok yang berfungsi sebagai daerah resapan air sekaligus ruang rekreasi masyarakat. Di sekelilingnya terdapat jalur pejalan kaki, area duduk, dan warung kuliner lokal.",
        "location": "Pengasinan, Kecamatan Sawangan, Kota Depok",
        "highlights": ["Pemandangan perairan alami", "Jalur santai tepi situ", "Kuliner warga sekitar"],
        "query": "Situ Pengasinan Depok",
        "image_key": "situPengasinan",
    },
    {
        "id": "taman-wiladatika",
        "name": "Taman Wiladatika",
        "category": "Taman",
        "description": "Kawasan taman dan rekreasi keluarga yang memiliki area hijau luas, taman bunga, air mancur, serta ruang untuk kegiatan luar ruangan.",
        "detail": "Taman Bunga Wiladatika diresmikan pada tahun 1980 dan berada di kawasan Harjamukti, Cimanggis. Tempat ini memiliki hamparan taman bunga terawat, gazebo, kolam air mancur, serta sering dimanfaatkan untuk wisata keluarga dan kegiatan kepramukaan.",
        "location": "Jalan Jambore, Harjamukti, Cimanggis, Depok",
        "highlights": ["Taman bunga dan air mancur", "Area piknik keluarga", "Kawasan rindang & fotogenik"],
        "query": "Taman Wiladatika Depok",
        "image_key": "tamanWiladatika",
    },
    {
        "id": "dkandang-farm",
        "name": "D'Kandang Amazing Farm",
        "category": "Edukasi",
        "description": "Tempat rekreasi bernuansa peternakan dan pertanian edukatif yang memperkenalkan anak-anak pada kegiatan alam, tanaman, dan hewan ternak.",
        "detail": "D'Kandang Amazing Farm menghadirkan konsep agrowisata dan edukasi keluarga di Sawangan. Pengunjung dapat mengenal aktivitas peternakan, berkebun, memerah susu, serta mengikuti beragam wahana permainan luar ruang yang ramah anak.",
        "location": "Pasir Putih, Kecamatan Sawangan, Kota Depok",
        "highlights": ["Edukasi peternakan & berkebun", "Ramah anak dan sekolah", "Suasana asri pedesaan"],
        "query": "D'Kandang Amazing Farm Depok",
        "image_key": "dkandangFarm",
    },
    {
        "id": "masjid-dian-al-mahri",
        "name": "Masjid Dian Al-Mahri",
        "category": "Ikon",
        "description": "Masjid yang dikenal luas dengan kubah berlapis emas dan arsitektur monumental. Masyarakat sering menyebutnya Masjid Kubah Emas.",
        "detail": "Dibangun oleh Hj. Dian Djuriah Maimun Al Rasyid dan diresmikan pada 31 Desember 2006, Masjid Dian Al-Mahri berdiri di atas lahan luas di Meruyung, Limo. Lima kubahnya dilapisi emas, menjadikannya salah satu ikon arsitektur religi paling terkenal di Depok dan Jawa Barat.",
        "location": "Jalan Raya Meruyung, Meruyung, Limo, Depok",
        "highlights": ["Lima kubah berlapis emas", "Arsitektur Timur Tengah klasik", "Pelataran luas dan taman tertata"],
        "query": "Masjid Dian Al Mahri Depok",
        "image_key": "masjidKubahEmas",
    },
    {
        "id": "situ-rawa-besar",
        "name": "Situ Rawa Besar",
        "category": "Alam",
        "description": "Salah satu situ di wilayah Depok yang menjadi bagian dari lanskap perairan, ruang terbuka hijau, dan lingkungan perkotaan di Pancoran Mas.",
        "detail": "Situ Rawa Besar terletak di kawasan Depok Jaya, Pancoran Mas. Selain berperan penting dalam tata air perkotaan dan pengendalian banjir, kawasan situ ini menjadi ruang interaksi warga serta titik aktivitas rekreasi sederhana di tengah kota.",
        "location": "Kawasan Depok Jaya, Pancoran Mas, Kota Depok",
        "highlights": ["Lanskap perairan tengah kota", "Area resapan & ekologi lokal", "Dekat pusat kota Depok"],
        "query": "Situ Rawa Besar Depok",
        "image_key": "situRawaBesar",
    },
    {
        "id": "alun-alun-depok",
        "name": "Alun-Alun Kota Depok",
        "category": "Ruang Publik",
        "description": "Ruang terbuka publik modern untuk olahraga, rekreasi, dan kegiatan komunitas. Menjadi salah satu fasilitas publik kebanggaan warga kota.",
        "detail": "Berada di kawasan Grand Depok City, Alun-Alun Kota Depok memiliki berbagai fasilitas seperti lapangan olahraga, taman bermain anak, skatepark, menara pandang, pendopo, serta area terbuka hijau untuk agenda warga dan komunitas.",
        "location": "Kawasan Grand Depok City, Jatimulya, Cilodong, Depok",
        "highlights": ["Fasilitas olahraga & skatepark", "Taman bermain & ruang komunitas", "Ruang terbuka hijau modern"],
        "query": "Alun Alun Kota Depok",
        "image_key": "alunAlunDepok",
    },
]

FOODS = [
    {
        "id": "olahan-belimbing",
        "name": "Olahan Belimbing Dewa",
        "category": "Ikon Buah & UMKM",
        "description": "Belimbing Dewa merupakan ikon buah Kota Depok yang diolah pelaku UMKM menjadi beragam produk oleh-oleh seperti dodol, sirup, keripik, selai, jus, hingga kue.",
        "origin": "Cipayung, Pancoran Mas, & UMKM Kota Depok",
        "note": "Produk unggulan Dekranasda dan Toko Oleh-oleh Kota Depok",
        "query": "dodol belimbing Depok",
        "image_key": "belimbingDepok",
    },
    {
        "id": "dodol-belimbing",
        "name": "Dodol Belimbing",
        "category": "Camilan Tradisional",
        "description": "Camilan manis bertekstur legit berbahan dasar sari buah belimbing yang diolah secara tradisional menjadi oleh-oleh khas UMKM Depok.",
        "origin": "Sentra UMKM Belimbing Depok",
        "note": "Tersedia dalam kemasan kotak oleh-oleh khas daerah",
        "query": "dodol belimbing",
        "image_key": "dodolBelimbing",
    },
    {
        "id": "sirup-belimbing",
        "name": "Sirup Belimbing",
        "category": "Minuman Segar",
        "description": "Minuman konsentrat dengan cita rasa asam-manis segar khas buah belimbing Depok. Praktis disajikan dingin sebagai pelepas dahaga.",
        "origin": "UMKM Pengolah Buah Depok",
        "note": "Salah satu variasi minuman khas unggulan daerah",
        "query": "sirup belimbing",
        "image_key": "sirupBelimbing",
    },
    {
        "id": "keripik-belimbing",
        "name": "Keripik Belimbing",
        "category": "Camilan Kering",
        "description": "Irisan buah belimbing yang diolah menggunakan teknik pengeringan vakum sehingga menghasilkan keripik renyah bernutrisi tanpa menghilangkan rasa buahnya.",
        "origin": "UMKM Kuliner Depok",
        "note": "Tahan lama dan praktis dijadikan buah tangan",
        "query": "keripik belimbing",
        "image_key": "keripikBelimbing",
    },
    {
        "id": "cireng-depok",
        "name": "Cireng Depok",
        "category": "Jajanan Populer",
        "description": "Camilan berbahan tepung tapioka dengan tekstur renyah di luar dan kenyal di dalam. Banyak diproduksi pelaku UMKM Depok dalam varian original hingga bumbu rujak.",
        "origin": "Sentra Kuliner & UMKM Depok",
        "note": "Kerap hadir dalam pameran produk unggulan daerah",
        "query": "cireng",
        "image_key": "cirengDepok",
    },
]

TIMELINE = [
    {
        "year": "1696",
        "title": "Pembelian tanah Depok",
        "text": "Cornelis Chastelein tercatat membeli tanah di kawasan Depok. Peristiwa ini menjadi salah satu tonggak penting dalam sejarah awal wilayah Depok.",
    },
    {
        "year": "1700-an",
        "title": "Tumbuhnya komunitas Depok",
        "text": "Kawasan ini berkembang sebagai tanah partikelir dengan kegiatan pertanian, perkebunan, serta komunitas masyarakat yang beragam.",
    },
    {
        "year": "1714",
        "title": "Wasiat Cornelis Chastelein",
        "text": "Chastelein menulis wasiat pada 13 Maret 1714 dan wafat pada 28 Juni 1714. Sejarah Depok kemudian berkaitan erat dengan komunitas penerima warisan dan 12 marga.",
    },
    {
        "year": "1981–1982",
        "title": "Kota Administratif Depok",
        "text": "Pemerintah membentuk Kota Administratif Depok melalui PP Nomor 43 Tahun 1981, yang diresmikan pada 18 Maret 1982.",
    },
    {
        "year": "27 April 1999",
        "title": "Menjadi kota otonom",
        "text": "Melalui Undang-Undang Nomor 15 Tahun 1999, Depok ditetapkan sebagai daerah kota otonom yang memiliki pemerintahan daerah sendiri di Jawa Barat.",
    },
]


@app.route("/")
@app.route("/sejarah")
@app.route("/profil")
@app.route("/wisata")
@app.route("/kuliner")
@app.route("/pendidikan")
@app.route("/galeri")
@app.route("/peta")
@app.route("/lokasi")
@app.route("/sitemap")
def index():
    path = request.path.strip("/").lower()
    if path == "lokasi":
        path = "peta"
    initial_page = path if path in SPA_ROUTES else "home"
    return render_template(
        "index.html",
        initial_page=initial_page,
        destinations=DESTINATIONS,
        foods=FOODS,
        timeline=TIMELINE,
    )


@app.get("/api/portal-data")
def portal_data():
    """Menyediakan data terstruktur portal untuk kebutuhan interaksi JavaScript."""
    return jsonify({
        "destinations": DESTINATIONS,
        "foods": FOODS,
        "timeline": TIMELINE,
    })


@app.get("/api/images")
def images():
    """Mengambil foto Wikimedia Commons dengan penyaringan judul agar tidak salah konteks."""
    query = request.args.get("q", "Depok").strip()[:120]
    if not query:
        return jsonify({"images": []})

    q = query.lower()
    anchors = {
        "chastelein": ["chastelein", "cornelis"],
        "situ pengasinan": ["pengasinan"],
        "taman wiladatika": ["wiladatika"],
        "d'kandang": ["kandang"],
        "masjid dian al mahri": ["mahri", "dian"],
        "situ rawa besar": ["rawa", "besar"],
        "alun alun kota depok": ["alun", "depok"],
        "universitas indonesia": ["universitas", "indonesia"],
        "belimbing": ["belimbing"],
        "dodol": ["dodol"],
        "sirup": ["sirup"],
        "keripik": ["keripik"],
        "cireng": ["cireng"],
    }
    required = next((v for k, v in anchors.items() if k in q), ["depok"])

    api_url = (
        "https://commons.wikimedia.org/w/api.php?action=query"
        "&generator=search&gsrnamespace=6&gsrlimit=30"
        "&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1000"
        "&format=json&gsrsearch=" + quote(query)
    )
    req = Request(api_url, headers={"User-Agent": "MengenalDepokEducationalWebsite/1.2 (educational project)"})

    try:
        with urlopen(req, timeout=10) as response:
            payload = json.loads(response.read().decode("utf-8"))
        pages = payload.get("query", {}).get("pages", {})
        result = []
        for page in pages.values():
            title = page.get("title", "").replace("File:", "")
            title_lower = title.lower()
            if not all(word in title_lower for word in required):
                continue
            info = (page.get("imageinfo") or [{}])[0]
            thumb = info.get("thumburl") or info.get("url")
            if thumb:
                result.append({
                    "title": title,
                    "url": thumb,
                    "page": "https://commons.wikimedia.org/wiki/" + quote(page.get("title", "").replace(" ", "_")),
                })
        return jsonify({"images": result[:8]})
    except Exception:
        return jsonify({"images": [], "message": "Gambar tidak dapat dimuat saat ini."}), 200


@app.get("/api/map")
def map_search():
    location = request.args.get("q", "Depok, Jawa Barat, Indonesia").strip()[:180]
    if not location:
        location = "Depok, Jawa Barat, Indonesia"
    return jsonify({
        "query": location,
        "embed_url": "https://www.google.com/maps?q=" + quote(location) + "&output=embed",
        "external_url": "https://www.google.com/maps/search/?api=1&query=" + quote(location),
    })


if __name__ == "__main__":
    app.run(debug=True)
