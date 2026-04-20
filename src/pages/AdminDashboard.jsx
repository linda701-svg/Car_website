import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Car, MessageSquare, Trash2, CheckCircle, Clock, Home, Plus, Edit2, X, Mail, Eye, Phone, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard = ({ setPage, onLogout }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [bookings, setBookings] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [fleetCars, setFleetCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingMockData, setUsingMockData] = useState(false);
  const [newCar, setNewCar] = useState({ name: '', price: '', seats: '5 Seats', fuel: 'Gasoline', trans: 'Automatic', img: '' });
  const [isAddingCar, setIsAddingCar] = useState(false);
  const [editingCarId, setEditingCarId] = useState(null);
  const [subscribers, setSubscribers] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [bookingsRes, contactsRes, carsRes, subRes] = await Promise.all([
          fetch('http://localhost:5000/api/bookings'),
          fetch('http://localhost:5000/api/contact'),
          fetch('http://localhost:5000/api/cars'),
          fetch('http://localhost:5000/api/newsletter')
        ]);
        
        if (!bookingsRes.ok || !contactsRes.ok || !carsRes.ok || !subRes.ok) throw new Error('Backend not running');

        const bookingsData = await bookingsRes.json();
        const contactsData = await contactsRes.json();
        const carsData = await carsRes.json();
        const subData = await subRes.json();
        
        setBookings(bookingsData.data);
        setContacts(contactsData.data);
        setFleetCars(carsData.data);
        setSubscribers(subData.data);
        setUsingMockData(false);
      } catch (error) {
        console.warn('Could not connect to backend, using mock data for preview.', error);
        setUsingMockData(true);
        // Fallback Mock Data for UI presentation
        setBookings([
          { _id: '1', fullName: 'John Doe', email: 'john@example.com', pickupDate: '2026-05-10', status: 'Pending', createdAt: new Date().toISOString() },
          { _id: '2', fullName: 'Sarah Smith', email: 'sarah@test.com', pickupDate: '2026-06-15', status: 'Confirmed', createdAt: new Date(Date.now() - 86400000).toISOString() },
          { _id: '3', fullName: 'Michael Brown', email: 'mike@demo.com', pickupDate: '2026-05-12', status: 'Cancelled', createdAt: new Date(Date.now() - 172800000).toISOString() },
        ]);
        setContacts([
          { _id: '1', name: 'Alice Cooper', email: 'alice@rock.com', subject: 'Corporate Rental', message: 'Do you offer monthly corporate rates for the Audi Fleet?', createdAt: new Date().toISOString() },
          { _id: '2', name: 'Bob Singer', email: 'bob@hunting.com', subject: 'Late Dropoff', message: 'I need to return the car at 3am. Is the airport dropoff 24/7?', createdAt: new Date(Date.now() - 3600000).toISOString() },
        ]);
        setFleetCars([
          { _id: '1', name: 'Velona S1', price: 95, seats: '5 Seats', fuel: 'Gasoline', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-6.png' },
          { _id: '2', name: 'Marque L7', price: 105, seats: '5 Seats', fuel: 'Hybrid', trans: 'Automatic', img: 'https://tripcar.tokotema.xyz/wp-content/uploads/2025/07/image-7.png' }
        ]);
        setSubscribers([
          { _id: '1', email: 'fan@cars.com', createdAt: new Date().toISOString() },
          { _id: '2', email: 'vip@travel.com', createdAt: new Date(Date.now() - 86400000).toISOString() }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleDeleteSubscriber = async (id) => {
    if (!window.confirm('Are you sure you want to remove this subscriber?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/newsletter/${id}`, { method: 'DELETE' });
      if (res.ok) setSubscribers(subscribers.filter(sub => sub._id !== id));
    } catch (error) {
      if (usingMockData) setSubscribers(subscribers.filter(sub => sub._id !== id));
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    
    try {
      const res = await fetch(`http://localhost:5000/api/contact/${id}`, { method: 'DELETE' });
      if (res.ok) setContacts(contacts.filter(contact => contact._id !== id));
    } catch (error) {
      if (usingMockData) setContacts(contacts.filter(contact => contact._id !== id));
    }
  };

  const handleDeleteBooking = async (id) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/bookings/${id}`, { method: 'DELETE' });
      if (res.ok) setBookings(bookings.filter(b => b._id !== id));
    } catch (error) {
      if (usingMockData) setBookings(bookings.filter(b => b._id !== id));
    }
  };

  const handleCancelEdit = () => {
    setNewCar({ name: '', price: '', seats: '5 Seats', fuel: 'Gasoline', trans: 'Automatic', img: '' });
    setEditingCarId(null);
    setIsAddingCar(false);
    if (document.getElementById('carImageInput')) document.getElementById('carImageInput').value = '';
  };

  const handleEditClick = (car) => {
    setNewCar(car);
    setEditingCarId(car._id);
    setIsAddingCar(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddCar = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...newCar };
      delete payload._id; // Ensure _id is not in update body

      if (editingCarId) {
        const res = await fetch(`http://localhost:5000/api/cars/${editingCarId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          const data = await res.json();
          setFleetCars(fleetCars.map(c => c._id === editingCarId ? data.data : c));
          handleCancelEdit();
        }
      } else {
        const res = await fetch('http://localhost:5000/api/cars', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newCar)
        });
        if (res.ok) {
          const data = await res.json();
          setFleetCars([data.data, ...fleetCars]);
          handleCancelEdit();
        }
      }
    } catch (error) {
      if (usingMockData) {
        if (editingCarId) {
          setFleetCars(fleetCars.map(c => c._id === editingCarId ? { ...newCar, _id: editingCarId } : c));
        } else {
          setFleetCars([{ ...newCar, _id: Date.now().toString() }, ...fleetCars]);
        }
        handleCancelEdit();
      }
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewCar({ ...newCar, img: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteCar = async (id) => {
    if (!window.confirm('Delete this car?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/cars/${id}`, { method: 'DELETE' });
      if (res.ok) setFleetCars(fleetCars.filter(car => car._id !== id));
    } catch (error) {
      if (usingMockData) setFleetCars(fleetCars.filter(car => car._id !== id));
    }
  };

  const TabButton = ({ id, icon: Icon, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`d-flex align-items-center gap-3 w-100 p-3 mb-2 rounded-2 border-0 text-start transition-all ${activeTab === id ? 'bg-primary text-white' : 'bg-transparent text-gray hover-bg-darker'}`}
      style={{ fontWeight: activeTab === id ? '700' : '500' }}
    >
      <Icon size={20} />
      <span className="text-uppercase ls-1 small">{label}</span>
      {id === 'bookings' && activeTab !== id && <span className="ms-auto badge bg-darker text-gray">{bookings.length}</span>}
      {id === 'contacts' && activeTab !== id && <span className="ms-auto badge bg-darker text-gray">{contacts.length}</span>}
    </button>
  );

  return (
    <div className="bg-black min-vh-100 py-5">
      <div className="container-fluid px-lg-5">
        
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center border-bottom border-secondary border-opacity-25 pb-4 mb-4">
          <div className="d-flex align-items-center gap-3">
            <div className="bg-primary p-2 rounded-2 d-flex align-items-center justify-content-center">
              <LayoutDashboard color="white" />
            </div>
            <div>
              <h2 className="text-white tomorrow-font mb-0">TRIPCAR <span className="text-primary">ADMIN</span></h2>
              <p className="text-gray mb-0 small anta-font opacity-75">Command Center & Analytics</p>
            </div>
          </div>
          <div className="d-flex align-items-center gap-3">
            {usingMockData && (
               <div className="badge bg-danger bg-opacity-25 border border-danger text-danger p-2 px-3 rounded-2 anta-font">
                 Database Offline - Showing Preview Data
               </div>
            )}
            <button 
              className="btn btn-outline-light d-flex align-items-center gap-2 rounded-2 px-3 hover-bg-light hover-text-dark transition-all"
              onClick={() => setPage && setPage('home')}
            >
              <Home size={18} />
              <span className="text-uppercase ls-1 small fw-bold anta-font">Site</span>
            </button>
            <button 
              className="btn btn-outline-danger d-flex align-items-center gap-2 rounded-2 px-3 transition-all"
              onClick={onLogout}
            >
              <LogOut size={18} />
              <span className="text-uppercase ls-1 small fw-bold anta-font">Logout</span>
            </button>
          </div>
        </div>

        <div className="row g-4">
          {/* Sidebar */}
          <div className="col-lg-2">
            <div className="card-premium bg-darker p-3 h-100 border-secondary border-opacity-10 position-sticky" style={{ top: '100px' }}>
              <div className="small text-gray text-uppercase fw-bold ls-2 mb-4 px-2 opacity-50 tomorrow-font">Menu</div>
              <TabButton id="overview" icon={LayoutDashboard} label="Overview" />
              <TabButton id="cars" icon={Car} label="Cars" />
              <TabButton id="bookings" icon={Car} label="Bookings" />
              <TabButton id="contacts" icon={MessageSquare} label="Messages" />
              <TabButton id="newsletter" icon={Mail} label="Newsletter" />
            </div>
          </div>

          {/* Main Content Area */}
          <div className="col-lg-10">
            {loading ? (
              <div className="d-flex justify-content-center align-items-center h-100">
                <div className="spinner-border text-primary" role="status"></div>
              </div>
            ) : (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* OVERVIEW TAB */}
                {activeTab === 'overview' && (
                  <div>
                    <h4 className="text-white tomorrow-font mb-4">Dashboard Overview</h4>
                    <div className="row g-4 mb-5">
                      <div className="col-md-3">
                        <div className="card-premium bg-darker p-4 border-secondary border-opacity-10">
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <div className="text-gray small text-uppercase ls-1 anta-font">Total Bookings</div>
                            <Car className="text-primary" size={20} />
                          </div>
                          <div className="display-4 text-white fw-bold tomorrow-font">{bookings.length}</div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="card-premium bg-darker p-4 border-secondary border-opacity-10">
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <div className="text-gray small text-uppercase ls-1 anta-font">Cars</div>
                            <Car className="text-primary" size={20} />
                          </div>
                          <div className="display-4 text-white fw-bold tomorrow-font">{fleetCars.length}</div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="card-premium bg-darker p-4 border-secondary border-opacity-10">
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <div className="text-gray small text-uppercase ls-1 anta-font">Unread Messages</div>
                            <MessageSquare className="text-primary" size={20} />
                          </div>
                          <div className="display-4 text-white fw-bold tomorrow-font">{contacts.length}</div>
                        </div>
                      </div>
                      <div className="col-md-3">
                        <div className="card-premium bg-darker p-4 border-secondary border-opacity-10">
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <div className="text-gray small text-uppercase ls-1 anta-font">Subscribers</div>
                            <Mail className="text-primary" size={20} />
                          </div>
                          <div className="display-4 text-white fw-bold tomorrow-font">{subscribers.length}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* BOOKINGS TAB */}
                {activeTab === 'bookings' && (
                  <div className="card-premium bg-darker p-0 overflow-hidden border-secondary border-opacity-10">
                    <div className="p-4 border-bottom border-secondary border-opacity-10 d-flex justify-content-between align-items-center">
                      <h5 className="text-white tomorrow-font mb-0">Recent Reservations</h5>
                      <button className="btn btn-sm btn-outline-light text-uppercase ls-1 anta-font">Export CSV</button>
                    </div>
                    <div className="table-responsive">
                      <table className="table table-dark table-hover mb-0 anta-font align-middle">
                        <thead className="bg-black text-gray small text-uppercase ls-1 opacity-75">
                          <tr>
                            <th className="py-3 px-4 border-secondary border-opacity-10">Date Request</th>
                            <th className="py-3 px-4 border-secondary border-opacity-10">Client Name</th>
                            <th className="py-3 px-4 border-secondary border-opacity-10">Email</th>
                            <th className="py-3 px-4 border-secondary border-opacity-10">Pickup Date</th>
                            <th className="py-3 px-4 border-secondary border-opacity-10">Status</th>
                            <th className="py-3 px-4 border-secondary border-opacity-10 text-end">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bookings.map((booking) => (
                            <tr key={booking._id} className="border-secondary border-opacity-10">
                              <td className="py-3 px-4 text-white opacity-75 small">{new Date(booking.createdAt).toLocaleDateString()}</td>
                              <td className="py-3 px-4 text-white fw-bold">{booking.fullName}</td>
                              <td className="py-3 px-4 text-gray">{booking.email}</td>
                              <td className="py-3 px-4 text-white d-flex align-items-center gap-2"><Clock size={14} className="text-primary"/> {new Date(booking.pickupDate).toLocaleDateString()}</td>
                              <td className="py-3 px-4">
                                <span className={`badge px-2 py-1 rounded-1 ${booking.status === 'Pending' ? 'bg-warning text-dark' : booking.status === 'Confirmed' ? 'bg-success text-white' : 'bg-danger text-white'}`}>
                                  {booking.status}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-end">
                                <div className="d-flex justify-content-end gap-2">
                                  <button 
                                    className="btn btn-sm btn-link text-primary p-0 border-0 hover-scale-110"
                                    onClick={() => setSelectedBooking(booking)}
                                    title="View Record"
                                  >
                                    <Eye size={18} />
                                  </button>
                                  <button 
                                    className="btn btn-sm btn-link text-danger p-0 border-0 hover-scale-110"
                                    onClick={() => handleDeleteBooking(booking._id)}
                                    title="Delete Record"
                                  >
                                    <Trash2 size={18} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                          {bookings.length === 0 && (
                            <tr><td colSpan="6" className="text-center py-5 text-gray">No bookings found.</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* CONTACTS TAB */}
                {activeTab === 'contacts' && (
                  <div className="card-premium bg-darker p-0 overflow-hidden border-secondary border-opacity-10">
                    <div className="p-4 border-bottom border-secondary border-opacity-10">
                      <h5 className="text-white tomorrow-font mb-0">Customer Messages</h5>
                    </div>
                    <div className="d-flex flex-column">
                      {contacts.map((msg) => (
                        <div key={msg._id} className="p-4 border-bottom border-secondary border-opacity-10 hover-bg-dark transition-all">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <div>
                              <h6 className="text-white fw-bold mb-1">{msg.name}</h6>
                              <div className="small text-primary">{msg.email}</div>
                            </div>
                            <div className="small text-gray opacity-50 anta-font">{new Date(msg.createdAt).toLocaleString()}</div>
                          </div>
                          <div className="mt-3">
                            <div className="small text-uppercase fw-bold text-gray ls-1 mb-2">SUBJECT: {msg.subject}</div>
                            <p className="text-white opacity-75 mb-0 fw-light" style={{ lineHeight: '1.6' }}>"{msg.message}"</p>
                          </div>
                          <div className="mt-4 d-flex gap-2">
                            <button className="btn btn-sm btn-premium rounded-1 px-4 py-2">Reply</button>
                            <button className="btn btn-sm btn-outline-light rounded-1 px-4 py-2 opacity-50 hover-opacity-100">Archive</button>
                            <button 
                              className="btn btn-sm btn-outline-danger ms-auto rounded-1 px-3 py-2 d-flex align-items-center gap-2"
                              onClick={() => handleDeleteMessage(msg._id)}
                            >
                              <Trash2 size={16} /> Delete
                            </button>
                          </div>
                        </div>
                      ))}
                      {contacts.length === 0 && (
                        <div className="text-center py-5 text-gray">No messages found.</div>
                      )}
                    </div>
                  </div>
                )}
                {/* CARS TAB */}
                {activeTab === 'cars' && (
                  <div className="card-premium bg-darker p-0 overflow-hidden border-secondary border-opacity-10">
                    <div className="p-4 border-bottom border-secondary border-opacity-10 d-flex justify-content-between align-items-center">
                      <h5 className="text-white tomorrow-font mb-0">Manage Fleet</h5>
                      <button className="btn btn-premium d-flex align-items-center gap-2" onClick={() => isAddingCar ? handleCancelEdit() : setIsAddingCar(true)}>
                        {isAddingCar ? <X size={18} /> : <Plus size={18} />} {isAddingCar ? 'Cancel' : 'Add New Car'}
                      </button>
                    </div>

                    {isAddingCar && (
                      <div className="p-4 border-bottom border-secondary border-opacity-10 bg-black">
                        <form onSubmit={handleAddCar}>
                          <div className="row g-3">
                            <div className="col-md-6">
                              <label className="text-gray small mb-1">Car Name</label>
                              <input type="text" required className="form-control bg-dark border-secondary border-opacity-25 text-white" value={newCar.name} onChange={e => setNewCar({...newCar, name: e.target.value})} placeholder="e.g. Velona S1" />
                            </div>
                            <div className="col-md-6">
                              <label className="text-gray small mb-1">Price per Day ($)</label>
                              <input type="number" required className="form-control bg-dark border-secondary border-opacity-25 text-white" value={newCar.price} onChange={e => setNewCar({...newCar, price: e.target.value})} placeholder="95" />
                            </div>
                            <div className="col-md-3">
                              <label className="text-gray small mb-1">Seats</label>
                              <input type="text" required className="form-control bg-dark border-secondary border-opacity-25 text-white" value={newCar.seats} onChange={e => setNewCar({...newCar, seats: e.target.value})} placeholder="5 Seats" />
                            </div>
                            <div className="col-md-3">
                              <label className="text-gray small mb-1">Fuel Type</label>
                              <input type="text" required className="form-control bg-dark border-secondary border-opacity-25 text-white" value={newCar.fuel} onChange={e => setNewCar({...newCar, fuel: e.target.value})} placeholder="Gasoline" />
                            </div>
                            <div className="col-md-3">
                              <label className="text-gray small mb-1">Transmission</label>
                              <input type="text" required className="form-control bg-dark border-secondary border-opacity-25 text-white" value={newCar.trans} onChange={e => setNewCar({...newCar, trans: e.target.value})} placeholder="Automatic" />
                            </div>
                            <div className="col-md-12">
                              <label className="text-gray small mb-1">Image Upload (File)</label>
                              <input type="file" accept="image/*" id="carImageInput" required={!newCar.img} className="form-control bg-dark border-secondary border-opacity-25 text-white" onChange={handleImageUpload} />
                              {newCar.img && <div className="mt-2 text-success small anta-font">✓ Image attached and ready to save</div>}
                            </div>
                            <div className="col-12 mt-3 text-end">
                              <button type="submit" className="btn btn-primary anta-font px-4">{editingCarId ? 'Update Car' : 'Save Car'}</button>
                            </div>
                          </div>
                        </form>
                      </div>
                    )}

                    <div className="p-4 bg-black row g-4">
                      {fleetCars.map((car) => (
                        <div key={car._id} className="col-md-4">
                          <div className="card bg-darker border-secondary border-opacity-25 h-100 p-3 text-center position-relative">
                            <div className="position-absolute top-0 end-0 m-2 d-flex gap-2">
                              <button 
                                className="btn btn-sm btn-primary rounded-circle p-2" 
                                onClick={() => handleEditClick(car)}
                                title="Edit Car"
                              >
                                <Edit2 size={14} />
                              </button>
                              <button 
                                className="btn btn-sm btn-danger rounded-circle p-2" 
                                onClick={() => handleDeleteCar(car._id)}
                                title="Delete Car"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                            <img src={car.img} alt={car.name} height="120" className="object-fit-contain mt-3 mb-3"/>
                            <h6 className="text-white text-uppercase tomorrow-font mb-1">{car.name}</h6>
                            <p className="text-primary fw-bold mb-2">${car.price} <span className="text-gray small fw-normal opacity-50">/ day</span></p>
                            <div className="d-flex justify-content-center gap-2 small text-gray opacity-75 mt-auto">
                              <span>{car.seats}</span> • <span>{car.fuel}</span> • <span>{car.trans}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                      {fleetCars.length === 0 && (
                        <div className="col-12 text-center py-5 text-gray">No cars in fleet. Add one above.</div>
                      )}
                    </div>
                  </div>
                )}
                 {/* NEWSLETTER TAB */}
                {activeTab === 'newsletter' && (
                  <div className="card-premium bg-darker p-0 overflow-hidden border-secondary border-opacity-10">
                    <div className="p-4 border-bottom border-secondary border-opacity-10 d-flex justify-content-between align-items-center">
                      <h5 className="text-white tomorrow-font mb-0">Newsletter Subscribers</h5>
                      <button className="btn btn-sm btn-outline-light text-uppercase ls-1 anta-font">Export CSV</button>
                    </div>
                    <div className="table-responsive">
                      <table className="table table-dark table-hover mb-0 anta-font align-middle">
                        <thead className="bg-black text-gray small text-uppercase ls-1 opacity-75">
                          <tr>
                            <th className="py-3 px-4 border-secondary border-opacity-10">Subscribed On</th>
                            <th className="py-3 px-4 border-secondary border-opacity-10">Email Address</th>
                            <th className="py-3 px-4 border-secondary border-opacity-10 text-end">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {subscribers.map((sub) => (
                            <tr key={sub._id} className="border-secondary border-opacity-10">
                              <td className="py-3 px-4 text-white opacity-75 small">{new Date(sub.createdAt).toLocaleString()}</td>
                              <td className="py-3 px-4 text-white fw-bold">{sub.email}</td>
                              <td className="py-3 px-4 text-end">
                                <button className="btn btn-sm btn-link text-danger p-0 border-0 hover-scale-110" onClick={() => handleDeleteSubscriber(sub._id)}><Trash2 size={18} /></button>
                              </td>
                            </tr>
                          ))}
                          {subscribers.length === 0 && (
                            <tr><td colSpan="3" className="text-center py-5 text-gray">No subscribers found.</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Booking Details Modal */}
      <AnimatePresence>
        {selectedBooking && (
          <motion.div 
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center px-3"
            style={{ zIndex: 9999, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="card-premium bg-darker p-0 border border-secondary border-opacity-25 shadow-lg position-relative overflow-hidden"
              style={{ width: '100%', maxWidth: '700px' }}
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
            >
              {/* Modal Header */}
              <div className="p-4 border-bottom border-secondary border-opacity-10 d-flex justify-content-between align-items-center bg-black">
                <div>
                  <h5 className="text-white tomorrow-font mb-0 text-uppercase ls-2">Booking Detailed Record</h5>
                  <div className="small text-primary fw-bold anta-font ls-1 mt-1">ID: {selectedBooking._id}</div>
                </div>
                <button className="btn btn-outline-light rounded-circle p-2" onClick={() => setSelectedBooking(null)}>
                  <X size={20} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-4 p-lg-5">
                <div className="row g-4">
                  {/* Car Image & Info */}
                  <div className="col-md-5 text-center">
                    <img 
                      src={selectedBooking.carImg} 
                      alt={selectedBooking.carName} 
                      className="img-fluid rounded-2 mb-3 border border-secondary border-opacity-10"
                      style={{ height: '150px', width: '100%', objectFit: 'cover' }}
                    />
                    <h6 className="text-white tomorrow-font text-uppercase mb-1">{selectedBooking.carName}</h6>
                    <div className="d-flex justify-content-center gap-2 small text-gray opacity-75">
                      <span>{selectedBooking.carSeats}</span> • <span>{selectedBooking.carTrans}</span>
                    </div>
                    <div className="h4 text-primary fw-bold mt-2">${selectedBooking.carPrice}/day</div>
                  </div>

                  {/* Customer Information */}
                  <div className="col-md-7">
                    <div className="mb-4 pb-3 border-bottom border-secondary border-opacity-10">
                      <div className="small text-gray text-uppercase fw-bold ls-2 mb-2 tomorrow-font opacity-50">Customer Details</div>
                      <div className="text-white fw-bold h5 mb-1">{selectedBooking.fullName}</div>
                      <div className="d-flex align-items-center gap-2 text-primary small mb-1"><Mail size={14} /> {selectedBooking.email}</div>
                      {selectedBooking.phone && <div className="d-flex align-items-center gap-2 text-primary small"><Phone size={14} /> {selectedBooking.phone}</div>}
                    </div>

                    <div className="row g-3">
                      <div className="col-6">
                        <div className="small text-gray text-uppercase fw-bold ls-1 tomorrow-font opacity-50 mb-1">Pick-up</div>
                        <div className="text-white anta-font">{new Date(selectedBooking.pickupDate).toLocaleDateString()}</div>
                      </div>
                      <div className="col-6">
                        <div className="small text-gray text-uppercase fw-bold ls-1 tomorrow-font opacity-50 mb-1">Return</div>
                        <div className="text-white anta-font">{new Date(selectedBooking.returnDate).toLocaleDateString()}</div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-top border-secondary border-opacity-10">
                      <div className="small text-gray text-uppercase fw-bold ls-1 tomorrow-font opacity-50 mb-2">Request Status</div>
                      <span className={`badge px-3 py-2 rounded-1 h6 mb-0 ${selectedBooking.status === 'Pending' ? 'bg-warning text-dark' : selectedBooking.status === 'Confirmed' ? 'bg-success text-white' : 'bg-danger text-white'}`}>
                        {selectedBooking.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-black border-top border-secondary border-opacity-10 d-flex gap-2 justify-content-end">
                <button className="btn btn-outline-danger px-4 rounded-1" onClick={() => { handleDeleteBooking(selectedBooking._id); setSelectedBooking(null); }}>Delete Record</button>
                <button className="btn btn-premium px-4 rounded-1" onClick={() => setSelectedBooking(null)}>Close View</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
