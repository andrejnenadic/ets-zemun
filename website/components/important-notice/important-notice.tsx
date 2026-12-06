import "./important-notice.scss";

function ImportantNotice() {
  return (
    <section className="important-notice">
      <div className="important-notice-announcement">
        <div>
          <h1>VAŽNO OBAVEŠTENJE</h1>
          <center>
            <p>
              Poštovani učenici i roditelji,
              nastava u <strong>ponedeljak, 7. decembra</strong> i{" "}
              <strong>utorak, 8. decembra 2026.</strong> godine odvijaće se{" "}
              <strong>ONLINE</strong>.
            </p>
          </center>
        </div>

        <div>
          <h2>Vanredni ispiti:</h2>
          <ul>
            <li>
              Vanredni ispiti zakazani za 07.12. i 08.12. su{" "}
              <strong>ODLOŽENI</strong>.
            </li>
            <li>
              Novi termini biće <strong>naknadno objavljeni</strong> na sajtu
              škole.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ImportantNotice;
