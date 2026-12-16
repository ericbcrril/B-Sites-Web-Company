function RegisterCustomers() {
  
const externalLinks = require("../../data/externalLinks.json");

  return (
    <>
      <div className="customers-section">
        <img src="/bubolabs-icon.webp" alt="BuboLabs" draggable={false} />
        <h2>Accede a tu cuenta</h2>
        <form
          onScroll={(e) => e.preventDefault()}
          onSubmit={(e) => {
            e.preventDefault();
            const userName = e.target[0].value;
            const password = e.target[1].value;
          }}
        >
          <input
            type="text"
            placeholder="Usuario"
            maxLength={20}
            value={"user7479"}
          />
          <input
            type="password"
            name=""
            id=""
            placeholder="Contraseña"
            maxLength={20}
            value={"rth0BtLeitlc"}
          />
          <a href={externalLinks.webPage}>
            Aun no tengo cuenta || Olvide mi contraseña
          </a>
          <button type="submit">Acceder</button>
        </form>
      </div>
    </>
  );
}

export default RegisterCustomers;
