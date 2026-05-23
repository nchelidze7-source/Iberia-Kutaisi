function changeLanguage(language) {
  
  const geo = document.querySelectorAll('.geo');
  const eng = document.querySelectorAll('.eng');
  
  if (language === 'eng') {
    
    geo.forEach(item => {
      item.style.display = 'none';
    });
    
    eng.forEach(item => {
      item.style.display = 'block';
    });
    
  } else {
    
    geo.forEach(item => {
      item.style.display = 'block';
    });
    
    eng.forEach(item => {
      item.style.display = 'none';
    });
    
  }
  