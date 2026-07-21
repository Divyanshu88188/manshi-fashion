function Modal({ image, title, onClose }) {
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content">
        <img src={image} alt={title} />
        <h2>{title}</h2>
      </div>
    </div>
  );
}

export default Modal;