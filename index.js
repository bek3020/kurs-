const api_url = "https://68fb6f6994ec9606602607d5.mockapi.io/corses";
const coursesGrid = document.getElementById("courses-grid");
async function get() {
  const data = await (await fetch(api_url)).json();
  return data;
}

function getCategoryClasses(category) {
  switch (category) {
    case "Frontend":
      return { text: "text-indigo-600", bg: "bg-indigo-100" };
    case "Backend":
      return { text: "text-gray-600", bg: "bg-gray-100" };
    case "Data Science & AI":
      return { text: "text-teal-600", bg: "bg-teal-100" };
    case "Cloud & DevOps":
      return { text: "text-red-600", bg: "bg-red-100" };
    case "Mobile Development":
      return { text: "text-purple-600", bg: "bg-purple-100" };
    case "DevOps":
      return { text: "text-sky-600", bg: "bg-sky-100" };
    case "Programming Language":
      return { text: "text-amber-600", bg: "bg-amber-100" };
    case "Fullstack":
      return { text: "text-lime-600", bg: "bg-lime-100" };
    default:
      return { text: "text-gray-600", bg: "bg-gray-100" };
  }
}

function createCourseCard(course) {
  const card = document.createElement("div");
  // Umumiy karta klasslari
  card.classList.add(
    "bg-white",
    "rounded-xl",
    "shadow-2xl",
    "overflow-hidden",
    "hover:shadow-indigo-300",
    "transition-shadow",
    "duration-300",
    "transform",
    "hover:scale-[1.01]",
    "border",
    "border-gray-100"
  );

  const categoryClasses = getCategoryClasses(course.category);

  // HTML skeletiga ma'lumotlarni joylash
  card.innerHTML = `
                <img
                    class="w-full h-48 object-cover object-center"
                    src="${
                      course.img ||
                      "https://placehold.co/600x400/cccccc/333333?text=NO+IMAGE"
                    }"
                    alt="${course["course-name"] || "Kurs"} kursining rasmi"
                    onerror="this.onerror=null; this.src='https://placehold.co/600x400/cccccc/333333?text=Kurs';"
                />
                <div class="p-6">
                    <span
                        class="text-sm font-semibold ${categoryClasses.text} ${
    categoryClasses.bg
  } px-3 py-1 rounded-full mb-2 inline-block"
                    >${course.category || "Noma'lum"}</span>
                    <h3 class="text-xl font-bold text-gray-900 mb-2">
                        ${course["course-name"] || "Kurs nomi mavjud emas"}
                    </h3>
                    <p class="text-gray-600 text-sm mb-4">
                        ${course.description || "Tavsif mavjud emas."}
                    </p>
                    <div class="flex justify-between items-center mt-4">
                        <!-- Narx: dollarga o'xshatib formatlangan -->
                        <span class="text-2xl font-extrabold text-green-600"> $${
                          course.price || 0
                        } </span>
                        <button 
                            class="bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-600 transition shadow-md"
                            onclick="console.log('Savatga qo\'shish tugmasi bosildi: ${
                              course["course-name"]
                            }')"
                        >
                            Savatga Qo'shish
                        </button>
                    </div>
                </div>
            `;
  return card;
}

async function getAndRenderCourses() {
  if (!coursesGrid) return;

  // Yuklanish indikatorini ko'rsatish
  coursesGrid.innerHTML = `
                <div class="col-span-full flex justify-center items-center py-10">
                    <svg class="animate-spin -ml-1 mr-3 h-8 w-8 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p class="text-lg text-gray-600">Kurslar yuklanmoqda...</p>
                </div>
            `;

  try {
    // Ma'lumotlarni olish (Sizning uslubingizga mos)
    const courses = await (await fetch(api_url)).json();

    // Yuklanish indikatorini tozalash
    coursesGrid.innerHTML = "";

    if (courses.length === 0) {
      coursesGrid.innerHTML = `<p class="text-gray-500 col-span-full p-4 bg-yellow-50 rounded-lg">Hech qanday kurs topilmadi.</p>`;
      return;
    }

    // Har bir kurs uchun karta yaratish va gridga qo'shish
    courses.forEach((course) => {
      coursesGrid.appendChild(createCourseCard(course));
    });
  } catch (error) {
    // Xatolikni ko'rsatish
    console.error("Ma'lumotlarni yuklashda xatolik:", error);
    coursesGrid.innerHTML = `<p class="text-red-600 text-lg col-span-full p-4 bg-red-100 rounded-lg">Ma'lumotlarni yuklashda xatolik yuz berdi. Iltimos, keyinroq urinib ko'ring.</p>`;
  }
}

// Sahifa to'liq yuklangandan so'ng asosiy funksiyani ishga tushirish
document.addEventListener("DOMContentLoaded", getAndRenderCourses);
