import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';

function AddMovie({movies,setMovies}) {
    const [newmovie,setnewmovie]=useState(
        {
            name:"",
            posterurl:"",
            description:"",
            rating:""
        }
    )
    const handlechange=()=>{
        setMovies([...movies, newmovie])
    }

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  return (
    <div>
        <>
      <Button variant="warning" onClick={handleShow}>
        +
      </Button>

      <Modal show={show} onHide={handleClose} size='lg'>
        <img style={{width:"60%"}} src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmp2PzwDmoBJix90Y2Sjt1tOGKmwS6M5De4w&s'/>
        <div>
        <Modal.Header closeButton>
          <Modal.Title>Add Movie</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{display:'flex'}}>
            <Form style={{padding:"0 40px"}}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Movie Name</Form.Label>
        <Form.Control type="text" placeholder="Enter Movie Name " onChange={(e)=>setnewmovie({...newmovie,name:e.target.value})} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Movie description</Form.Label>
        <Form.Control type="text" placeholder="Enter Movie description " onChange={(e)=>setnewmovie({...newmovie, description:e.target.value})} />
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Movie image</Form.Label>
        <Form.Control type="text" placeholder="Enter Movie Image " onChange={(e)=>setnewmovie({...newmovie, posterurl:e.target.value})}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Movie Rating</Form.Label>
        <Form.Control type="text" placeholder="Enter Movie Rating " onChange={(e)=>setnewmovie({...newmovie, rating:e.target.value})}/>
      </Form.Group>
      </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button
  variant="primary"
  onClick={() => {
    handlechange();
    handleClose();
  }}
>

            Save Changes
          </Button>
        </Modal.Footer>
        </div>
      </Modal>
    </>
    </div>
  )
}

export default AddMovie