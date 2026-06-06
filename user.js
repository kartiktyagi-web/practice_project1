const arr = [
  { name: "Alice Johnson", age: 25, email: "alice.johnson@example.com" },
  { name: "Brian Smith", age: 30, email: "brian.smith@example.com" },
  { name: "Catherine Lee", age: 27, email: "catherine.lee@example.com" },
  { name: "David Brown", age: 35, email: "david.brown@example.com" },
  { name: "Ella Davis", age: 22, email: "ella.davis@example.com" },
  { name: "Frank Wilson", age: 40, email: "frank.wilson@example.com" },
  { name: "Grace Miller", age: 29, email: "grace.miller@example.com" },
  { name: "Henry Taylor", age: 33, email: "henry.taylor@example.com" },
  { name: "Isabella Moore", age: 26, email: "isabella.moore@example.com" },
  { name: "Jack Anderson", age: 31, email: "jack.anderson@example.com" }
];


const container = document.getElementById('accounts-container');


const cardHTML = arr.map(user => `
  <div class="bg-white p-6 rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition-shadow">
    <div class="flex items-center space-x-4"
      <div class="w-12 h-12 rounded-full bg-orange-200 flex items-center justify-center font-bold text-orange-700 text-xl">
        ${user.name.charAt(0)}
      </div>
      <div>
        <h3 class="text-xl font-bold text-slate-800">${user.name}</h3>
        <p class="text-sm text-slate-500">Age: ${user.age}</p>
        <p class="text-sm text-indigo-600 font-medium">${user.email}</p>
      </div>
    </div>
  </div>
`).join(''); 


container.innerHTML = cardHTML;

