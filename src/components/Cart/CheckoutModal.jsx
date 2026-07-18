import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { X, User, Phone, MapPin, CreditCard, CheckCircle2, ShoppingBag } from 'lucide-react';
import styles from './CheckoutModal.module.css';

const CheckoutModal = ({ isOpen, onClose }) => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: 'pickup', // pickup or delivery
    address: '',
    payment: 'cod', // cod or upi
  });
  const [errors, setErrors] = useState({});
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.name.trim()) newErrors.name = 'Name is required';
      if (!formData.phone.trim()) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^\d{10}$/.test(formData.phone.trim())) {
        newErrors.phone = 'Please enter a valid 10-digit phone number';
      }
    } else if (step === 2) {
      if (formData.type === 'delivery' && !formData.address.trim()) {
        newErrors.address = 'Delivery address is required';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      // Generate a random order number
      const num = Math.floor(1000 + Math.random() * 9000);
      const code = `GUL-${num}-${Math.random().toString(36).substring(2, 4).toUpperCase()}`;
      setOrderId(code);
      setStep(4);
    }
  };

  const handleFinish = () => {
    clearCart();
    setStep(1);
    setFormData({
      name: '',
      phone: '',
      type: 'pickup',
      address: '',
      payment: 'cod',
    });
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Header (Hide in success screen) */}
        {step < 4 && (
          <div className={styles.header}>
            <h2 className={styles.title}>Checkout</h2>
            <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
              <X size={20} />
            </button>
          </div>
        )}

        {/* Progress Bar (Hide in success screen) */}
        {step < 4 && (
          <div className={styles.progressContainer}>
            <div className={styles.progressBar}>
              <div 
                className={styles.progressFill} 
                style={{ width: `${((step - 1) / 2) * 100}%` }}
              ></div>
            </div>
            <div className={styles.stepsText}>
              <span className={step === 1 ? styles.stepActive : ''}>Contact</span>
              <span className={step === 2 ? styles.stepActive : ''}>Delivery</span>
              <span className={step === 3 ? styles.stepActive : ''}>Payment</span>
            </div>
          </div>
        )}

        {/* Form Body */}
        <div className={styles.body}>
          {step === 1 && (
            <div className={styles.stepContent}>
              <h3 className={styles.stepTitle}>Who is placing the order?</h3>
              <p className={styles.stepDesc}>We will contact you on this number to confirm your freshly baked order details.</p>
              
              <div className={styles.inputGroup}>
                <label htmlFor="name" className={styles.label}>Your Name</label>
                <div className={styles.inputWrapper}>
                  <User size={18} className={styles.inputIcon} />
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={errors.name ? `${styles.input} ${styles.inputError}` : styles.input}
                  />
                </div>
                {errors.name && <span className={styles.errorText}>{errors.name}</span>}
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="phone" className={styles.label}>Phone Number</label>
                <div className={styles.inputWrapper}>
                  <Phone size={18} className={styles.inputIcon} />
                  <input 
                    type="tel" 
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter 10-digit mobile number"
                    className={errors.phone ? `${styles.input} ${styles.inputError}` : styles.input}
                  />
                </div>
                {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={styles.stepContent}>
              <h3 className={styles.stepTitle}>How would you like to receive it?</h3>
              <p className={styles.stepDesc}>Pick up fresh from Sadar Bazar or get it delivered straight to your door.</p>

              <div className={styles.typeSelector}>
                <label className={formData.type === 'pickup' ? `${styles.typeCard} ${styles.typeCardActive}` : styles.typeCard}>
                  <input 
                    type="radio" 
                    name="type" 
                    value="pickup"
                    checked={formData.type === 'pickup'}
                    onChange={handleChange}
                    className={styles.radioHidden}
                  />
                  <ShoppingBag size={24} className={styles.typeIcon} />
                  <div>
                    <span className={styles.typeName}>Store Pickup</span>
                    <span className={styles.typeDesc}>Ready in 30 mins (Free)</span>
                  </div>
                </label>

                <label className={formData.type === 'delivery' ? `${styles.typeCard} ${styles.typeCardActive}` : styles.typeCard}>
                  <input 
                    type="radio" 
                    name="type" 
                    value="delivery"
                    checked={formData.type === 'delivery'}
                    onChange={handleChange}
                    className={styles.radioHidden}
                  />
                  <MapPin size={24} className={styles.typeIcon} />
                  <div>
                    <span className={styles.typeName}>Home Delivery</span>
                    <span className={styles.typeDesc}>Deliver across Shahjahanpur</span>
                  </div>
                </label>
              </div>

              {formData.type === 'pickup' ? (
                <div className={styles.infoBox}>
                  <h4 className={styles.infoBoxTitle}>Pickup Location</h4>
                  <p>Sadar Bazar Main Branch, Shahjahanpur, UP 242001</p>
                  <p className={styles.infoBoxSub}>Timings: 9 AM - 10 PM (Mon-Sun)</p>
                </div>
              ) : (
                <div className={styles.inputGroup}>
                  <label htmlFor="address" className={styles.label}>Delivery Address</label>
                  <div className={styles.textareaWrapper}>
                    <MapPin size={18} className={styles.textareaIcon} />
                    <textarea 
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter flat/house no, street name, landmark"
                      rows="3"
                      className={errors.address ? `${styles.textarea} ${styles.textareaError}` : styles.textarea}
                    ></textarea>
                  </div>
                  {errors.address && <span className={styles.errorText}>{errors.address}</span>}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className={styles.stepContent}>
              <h3 className={styles.stepTitle}>Select Payment Mode</h3>
              <p className={styles.stepDesc}>Pay securely on delivery or during pickup.</p>

              <div className={styles.paymentSelector}>
                <label className={formData.payment === 'cod' ? `${styles.payCard} ${styles.payCardActive}` : styles.payCard}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cod"
                    checked={formData.payment === 'cod'}
                    onChange={handleChange}
                    className={styles.radioHidden}
                  />
                  <CreditCard size={20} className={styles.payIcon} />
                  <div>
                    <span className={styles.payName}>Cash on Delivery / Pickup</span>
                    <span className={styles.payDesc}>Pay cash when you get the order</span>
                  </div>
                </label>

                <label className={formData.payment === 'upi' ? `${styles.payCard} ${styles.payCardActive}` : styles.payCard}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="upi"
                    checked={formData.payment === 'upi'}
                    onChange={handleChange}
                    className={styles.radioHidden}
                  />
                  <CreditCard size={20} className={styles.payIcon} />
                  <div>
                    <span className={styles.payName}>UPI / QR Code on Delivery</span>
                    <span className={styles.payDesc}>Scan QR via GPay, PhonePe, Paytm</span>
                  </div>
                </label>
              </div>

              {/* Order Summary Box */}
              <div className={styles.summaryBox}>
                <h4 className={styles.summaryTitle}>Order Summary</h4>
                <div className={styles.summaryScroll}>
                  {cartItems.map((item) => (
                    <div key={`${item.id}-${item.size}`} className={styles.summaryItem}>
                      <span className={styles.summaryQty}>{item.quantity}x</span>
                      <span className={styles.summaryName}>{item.name} ({item.size})</span>
                      <span className={styles.summaryPrice}>₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className={styles.summaryTotalRow}>
                  <span>Total Amount</span>
                  <span className={styles.summaryTotalAmt}>₹{cartTotal}</span>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className={styles.successState}>
              <div className={styles.successIconWrapper}>
                <CheckCircle2 size={64} className={styles.successIcon} />
              </div>
              <h3 className={styles.successHeading}>Order Placed!</h3>
              <p className={styles.successSub}>Thank you, {formData.name}. Your order has been registered.</p>
              
              <div className={styles.orderIdCard}>
                <span className={styles.orderIdLabel}>YOUR ORDER ID</span>
                <span className={styles.orderIdVal}>{orderId}</span>
              </div>

              <div className={styles.successDetails}>
                <div className={styles.detailRow}>
                  <span>Status</span>
                  <span className={styles.statusActive}>Awaiting Call Confirmation</span>
                </div>
                <div className={styles.detailRow}>
                  <span>Order Type</span>
                  <span>{formData.type === 'pickup' ? 'Store Pickup' : 'Home Delivery'}</span>
                </div>
                <div className={styles.detailRow}>
                  <span>Total Bill</span>
                  <span className={styles.boldText}>₹{cartTotal}</span>
                </div>
              </div>

              <p className={styles.successNotice}>
                Our baking team is on it! We will call you at <strong className={styles.primaryText}>{formData.phone}</strong> within 10 minutes to verify details and set your baking queue.
              </p>

              <button className={styles.finishBtn} onClick={handleFinish}>
                Awesome, Got It!
              </button>
            </div>
          )}
        </div>

        {/* Footer controls (Hide on success screen) */}
        {step < 4 && (
          <div className={styles.footer}>
            {step > 1 ? (
              <button className={styles.backBtn} onClick={handleBack}>
                Back
              </button>
            ) : (
              <div style={{ flex: 1 }}></div>
            )}
            
            {step < 3 ? (
              <button className={styles.nextBtn} onClick={handleNext}>
                Continue
              </button>
            ) : (
              <button className={styles.submitBtn} onClick={handleSubmit}>
                Place Order (₹{cartTotal})
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
