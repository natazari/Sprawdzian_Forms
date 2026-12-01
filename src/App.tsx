import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from "react";

 interface PropsGuest{
    id: number;
    name: string;
    email: string;
    phoneNo: string;
    ticketType: string;
  }

  function GuestItem({id, name, email, phoneNo,ticketType}: PropsGuest){
    return(
      <>
      <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    {/* <div className="guest-avatar">
                      {name[0].toUpperCase()}
                      
                    </div> */}

                    <div className="flex-grow-1">
                      <div className="fw-semibold"><p>{id}</p>
                       <p>{name}</p>
                      </div>
                      <div className="small text-secondary">
                        <p>{email}</p>
                      </div>
                      <div className="small text-secondary">
                        {phoneNo}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        {ticketType}
                      </span>
                      <div className="mt-2">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          type="button"
                        >
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>
      </>
    )
  }


function App() {
  function newId(){
    let idcounter = guests.length;
    
    return ++idcounter;
  }
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phoneNo:"",
  ticketType:""

});
const ticketTypes: string[] = ["Standard", "VIP", "Student", "Premium", "Speaker" ];
const ticketTypesItems = ticketTypes.map(ticketT => <option key={ticketT} value={ticketT}>{ticketT}</option>)

const[guests, setGuests] = useState<PropsGuest[]>([
    {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phoneNo: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phoneNo: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phoneNo: "+48603123456",
    ticketType: "student",
  }, 
]);
function createGuest(event:any){
  event.preventDefault();

if(guests.length===10){
  return;
}else{

  if(formData.name==="" || formData.email==="" ||formData.phoneNo==="" || formData.ticketType===""){
    alert("wypelnij wszystkie pola");
  }
  else if(formData.name.length<3){
    alert("odpowiednia dlugoss imienia i nazwiska");
  }else {
      const newGuest: PropsGuest = {
    id: newId(),
    name: formData.name,
    email: formData.email,
    phoneNo: formData.phoneNo,
    ticketType: formData.ticketType
    
  };
  
setGuests(prev=>[...prev, newGuest]);
formData.name="";
  

  console.log("Formularz został wysłany!");}
  }



  
}

function handleChange(event: any) {
  const { name, value } = event.target;
  console.log(event.target.value);

  setFormData(prev => ({
    ...prev,
    [name]: value
  }));
  

  
}
  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                3 <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                7
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <form onSubmit={createGuest}>

                <div className="mb-3">
                  <label className="form-label" >
                    Imię i nazwisko
                  </label>
                  <input
                    type="text"
                    className="form-control is-invalid"
                    id="name" name="name" value={formData.name} onChange={handleChange}
                    placeholder="Jan Kowalski"
                    

                  />
                  <div className="invalid-feedback">
                    Podaj poprawne imię i nazwisko.
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control is-invalid"
                    placeholder="nick@email.pl"
                    id="email" name="email" value={formData.email} onChange={handleChange}
                    

                  />
                  <div className="invalid-feedback">
                    Podaj poprawnego maila
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">
                   Numer telefonu
                  </label>
                  <input
                    type="text"
                    className="form-control is-invalid"
                    placeholder="48123123123"
                    min="9"
                    max="11"
                    id="phoneNo" name="phoneNo" value={formData.phoneNo} onChange={handleChange}
                    

                  />
                  <div className="invalid-feedback">
                    Podaj poprawny numer telefonu
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="ticketType">Typ biletu:</label>
      <select id="ticketType" name="ticketType" value={formData.ticketType} onChange={handleChange} 
      >
        <option value="">--wybierz--</option>
        {ticketTypesItems}
      </select>
                  <div className="invalid-feedback">
                    co
                  </div>
                </div>


               

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Dodaj uczestnika
                </button>

              </form>
            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {guests.map((guest, index)=> (
        <GuestItem key={index} id={guest.id} name={guest.name} email={guest.email}
        phoneNo={guest.phoneNo} ticketType={guest.ticketType} />
      ))}
               
              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
