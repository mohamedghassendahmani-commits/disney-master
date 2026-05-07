import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import BSNavbar from 'react-bootstrap/Navbar'; // 👈 renamed
import ReactStars from 'react-stars';

function MyNavbar({settext,setrate}) {

  const ratingChanged = (newRating) => {
    console.log(newRating);
  };

  return (
    <BSNavbar expand="lg" className="disney-navbar fixed-top w-100">
      <Container fluid className="navbar-container">

        <BSNavbar.Brand className="brand">
          Disney Movies
        </BSNavbar.Brand>

        <BSNavbar.Toggle />

        <BSNavbar.Collapse className="nav-content">

          <Nav className="nav-links">
            <Nav.Link href="#">Movies</Nav.Link>
            <Nav.Link href="#">Contact</Nav.Link>
            <Nav.Link href="#">About</Nav.Link>
          </Nav>

          <div className="right-section">

            <ReactStars
              count={5}
              size={22}
              color2={'#ffd700'}
              onChange={(newRating)=>setrate(newRating)}
            />

            <Form className="search-bar">
              <Form.Control type="search" placeholder="Search..." onChange={(e)=>settext(e.target.value)}/>
              <Button variant="warning">Search</Button>
            </Form>

          </div>

        </BSNavbar.Collapse>

      </Container>
    </BSNavbar>
  );
}

export default MyNavbar;