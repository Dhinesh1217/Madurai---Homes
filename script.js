const properties = [
 {name:"3 BHK Luxury Flat", area:"K.K. Nagar", type:"Flat", price:"₹78 Lakh", bhk:"3 BHK • 1450 Sq.ft", img:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800"},
 {name:"2 BHK Family Flat", area:"Anna Nagar", type:"Flat", price:"₹52 Lakh", bhk:"2 BHK • 980 Sq.ft", img:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"},
 {name:"4 BHK Premium Villa", area:"Tallakulam", type:"Villa", price:"₹1.60 Cr", bhk:"4 BHK • 2600 Sq.ft", img:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800"},
 {name:"Residential Plot", area:"Mattuthavani", type:"Plot", price:"₹36 Lakh", bhk:"1200 Sq.ft • DTCP Approved", img:"https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"},
 {name:"3 BHK New Flat", area:"Goripalayam", type:"Flat", price:"₹65 Lakh", bhk:"3 BHK • 1320 Sq.ft", img:"https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800"},
 {name:"3 BHK Garden Villa", area:"Thirunagar", type:"Villa", price:"₹95 Lakh", bhk:"3 BHK • 1900 Sq.ft", img:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"},
 {name:"2 BHK Budget Flat", area:"Avaniyapuram", type:"Flat", price:"₹38 Lakh", bhk:"2 BHK • 850 Sq.ft", img:"https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800"},
 {name:"Premium Plot", area:"Othakadai", type:"Plot", price:"₹28 Lakh", bhk:"1500 Sq.ft • Near Highway", img:"https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800"}
];

function showProperties(list){
  document.getElementById("propertyList").innerHTML = list.map(p => `
    <div class="card">
      <img src="${p.img}" alt="${p.name}">
      <div>
        <h3>${p.name}</h3>
        <p>📍 ${p.area}, Madurai</p>
        <p>${p.bhk}</p>
        <p class="price">${p.price}</p>
        <button onclick="enquire('${p.name}','${p.area}')">Book Site Visit</button>
      </div>
    </div>`).join("");

  document.getElementById("noResult").innerText =
    list.length ? "" : "No property found in this area";
}

function filterProperties(){
  const search = document.getElementById("searchInput").value.toLowerCase();
  const type = document.getElementById("typeFilter").value;

  const result = properties.filter(p =>
    p.area.toLowerCase().includes(search) &&
    (type === "all" || p.type === type)
  );

  showProperties(result);
}

function enquire(name, area){
  const msg = `Hi, I am interested in ${name} at ${area}, Madurai. Please share details.`;
  window.open("https://wa.me/919999999999?text=" + encodeURIComponent(msg));
}

function sendWhatsApp(){
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if(!name || !phone){
    alert("Name and phone number enter pannunga");
    return;
  }

  const msg = `Hi, my name is ${name}. I want a free site visit in Madurai. My number: ${phone}`;
  window.open("https://wa.me/919999999999?text=" + encodeURIComponent(msg));
}

showProperties(properties);