<style scoped>
.form-container {
  max-width: 400px;
  margin: 40px auto;
  padding: 32px 24px 24px 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 16px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
}
.form-container h3 {
  margin-bottom: 24px;
  color: #1976d2;
}
.form-container input {
  width: 100%;
  margin: 10px 0;
  padding: 10px 12px;
  border: 1px solid #d0d0d0;
  border-radius: 6px;
  font-size: 1rem;
}
.form-btn {
  width: 100%;
  margin: 18px 0 0 0;
  padding: 10px 0;
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}
.form-btn:disabled {
  background: #90caf9;
  cursor: not-allowed;
}
.form-btn:hover:not(:disabled) {
  background: #0d47a1;
}
</style>
