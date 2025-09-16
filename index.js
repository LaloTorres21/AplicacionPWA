// Estructura de la base de datos
const db = new Dexie ("Contactos");
db.version(1).stores({contactos: "++id, name, phone, email"});

const form = document.querySelector("#new-contact-form");
const input = document.querySelector("#new-contact-input");
const list_el = document.querySelector("#contacts");

// Agregar contacto
form.onsubmit = async (event) => {
    event.preventDefault();
    const name = form.querySelector("#name").value;
    const phone = form.querySelector("#phone").value;
    const email = form.querySelector("#email").value;
    const contacto =  {
        name: name,
        phone: phone,
        email: email
    }
    await db.contactos.add( contacto );
    await getContactos();
    form.reset();
}

// Display contactos
const getContactos = async () => {
    const allContactos = await db.contactos.reverse().toArray();
    list_el.innerHTML = allContactos
        .map(
            (contacto) => `
                <div class="table-row">
                    <div class="colum-name" id="name">${contacto.name}</div>
                    <div class="colum-phone" id="phone">${contacto.phone}</div>
                    <div class="colum-email" id="email">${contacto.email}</div>
                    <div class="delete-bottom">
                        <button class="delete" onclick="deleteContacto(event, ${contacto.id})"> Delete </button>
                    </div>
                </div>
            `
        )
        .join("");
};

window.onload = getContactos;

// Eliminar contacto
const deleteContacto = async (event, id) => {
    await db.contactos.delete(id);
    await getContactos();
};