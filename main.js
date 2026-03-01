class FormBuilder {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.form = document.createElement("div");
        this.form.className = "offset-3 col-6";
    }

    setTitle(title) {
        const titleLabel = document.querySelector(".fs-1");
        titleLabel.textContent = title;
        return this;
    }

    addField(labelText, id, type = "text") {
        const div = document.createElement("div");
        div.className = "mb-3";

        const label = document.createElement("label");
        label.className = "form-label";
        label.setAttribute("for", id);
        label.textContent = labelText;

        const input = document.createElement("input");
        input.type = type;
        input.id = id;
        input.className = "form-control";

        div.appendChild(label);
        div.appendChild(input);

        this.form.appendChild(div);

        return this;
    }

    addButton(text, id) {
        const button = document.createElement("button");
        button.id = id;
        button.className = "btn btn-primary mt-3";
        button.textContent = text;

        this.form.appendChild(button);

        return this;
    }

    build() {
        this.container.innerHTML = "";
        this.container.appendChild(this.form);
    }
}


class FormDirector {

    static createFormA(builder) {
        builder
            .setTitle("Formulario A")
            .addField("Nombre(s):", "field-name")
            .addField("Apellidos:", "field-last-name")
            .addField("Correo Electronico:", "field-email")
            .addButton("Mostrar otro", "btn-switch")
            .build();
    }

    static createFormB(builder) {
        builder
            .setTitle("Formulario B")
            .addField("Nombre(s):", "field-name")
            .addField("Apellidos:", "field-last-name")
            .addField("Telefono:", "field-telefono")
            .addField("Correo Electronico:", "field-email")
            .addField("Domicilio:", "field-domicilio")
            .addButton("Crear y acceder", "btn-switch")
            .build();
    }
}


let currentForm = "A";

function loadForm() {
    const builder = new FormBuilder("form-container");

    if (currentForm === "A") {
        FormDirector.createFormA(builder);
    } else {
        FormDirector.createFormB(builder);
    }

    document
        .getElementById("btn-switch")
        .addEventListener("click", () => {
            currentForm = currentForm === "A" ? "B" : "A";
            loadForm();
        });
}


document.addEventListener("DOMContentLoaded", () => {
    loadForm();
});