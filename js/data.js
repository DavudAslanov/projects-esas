/* ════════════════════════════════════════
   data.js  —  FOTOĞRAFLARINIZI & ALINTILARINIZI buradan düzenleyin
   ════════════════════════════════════════

   KENDİ FOTOĞRAFLARINIZI NASIL EKLERSİNİZ:
   1. Fotoğraflarınızı  images/  klasörünün içine koyun.
   2. `url` değerini dosya adıyla değiştirin, örneğin:
         url: 'images/fotograf1.jpg'
   3. Açıklamayı (caption) istediğiniz gibi değiştirin.

   İstediğiniz kadar obje ekleyebilirsiniz!
════════════════════════════════════════ */

const PHOTOS = [
  { url: 'images/image1.jpeg', caption: 'Saf büyü ✨'             },
  { url: 'images/image2.jpeg', caption: 'Benim güneşim ☀️'       },
  { url: 'images/image3.jpeg', caption: 'Sonsuza dek güzel 🌹'   },
  { url: 'images/image4.jpeg', caption: 'Benim tüm dünyam 💖'    },
  { url: 'images/image5.jpeg', caption: 'Zahmetsizce mükemmel 🌸'},
  { url: 'images/image6.jpeg', caption: 'Işıldayan ✨'           },
  { url: 'images/image7.jpeg', caption: 'En sevdiğim manzara 💕' },
  { url: 'images/image8.jpeg', caption: 'Zamansız 🌟'            },
  { url: 'images/image9.jpeg', caption: 'Basitçe büyüleyici 💫'  },
  { url: 'images/image10.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image11.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image12.jpeg',caption: 'Eşi benzeri yok 💝'     },

  { url: 'images/image13.jpeg', caption: 'Zamansız 🌟'            },
  { url: 'images/image14.jpeg', caption: 'Basitçe büyüleyici 💫'  },
  { url: 'images/image15.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image16.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image17.jpeg',caption: 'Eşi benzeri yok 💝'     },

  { url: 'images/image19.jpeg', caption: 'Basitçe büyüleyici 💫'  },
  { url: 'images/image20.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image21.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image22.jpeg',caption: 'Eşi benzeri yok 💝'     },

  { url: 'images/image23.jpeg', caption: 'Zamansız 🌟'            },
  { url: 'images/image24.jpeg', caption: 'Basitçe büyüleyici 💫'  },
  { url: 'images/image25.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image26.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image27.jpeg',caption: 'Eşi benzeri yok 💝'     },

   { url: 'images/image28.jpeg', caption: 'Zamansız 🌟'            },
  { url: 'images/image29.jpeg', caption: 'Basitçe büyüleyici 💫'  },
  { url: 'images/image30.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image31.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image32.jpeg',caption: 'Eşi benzeri yok 💝'     },

  { url: 'images/image33.jpeg', caption: 'Zamansız 🌟'            },
  { url: 'images/image34.jpeg', caption: 'Basitçe büyüleyici 💫'  },
  { url: 'images/image35.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image36.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image37.jpeg',caption: 'Eşi benzeri yok 💝'     },

   { url: 'images/image38.jpeg', caption: 'Zamansız 🌟'            },
  { url: 'images/image39.jpeg', caption: 'Basitçe büyüleyici 💫'  },
  { url: 'images/image40.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image41.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image42.jpeg',caption: 'Eşi benzeri yok 💝'     },

  { url: 'images/image43.jpeg', caption: 'Zamansız 🌟'            },
  { url: 'images/image44.jpeg', caption: 'Basitçe büyüleyici 💫'  },
  { url: 'images/image45.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image46.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image47.jpeg',caption: 'Eşi benzeri yok 💝'     },

  { url: 'images/image48.jpeg', caption: 'Zamansız 🌟'            },
  { url: 'images/image49.jpeg', caption: 'Basitçe büyüleyici 💫'  },
  { url: 'images/image50.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image51.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image52.jpeg',caption: 'Eşi benzeri yok 💝'     },

  { url: 'images/image53.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image54.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image55.jpeg',caption: 'Eşi benzeri yok 💝'     },

  { url: 'images/image56.jpeg', caption: 'Zamansız 🌟'            },
  { url: 'images/image57.jpeg', caption: 'Basitçe büyüleyici 💫'  },
  { url: 'images/image58.jpeg',caption: 'Benim her şeyim ❤️'     },
  { url: 'images/image59.jpeg',caption: 'Nefes kesici 🌺'        },
  { url: 'images/image60.jpeg',caption: 'Eşi benzeri yok 💝'     },
  { url: 'images/image61.jpeg',caption: 'Eşi benzeri yok 💝'     },
];

/* Sinematik alıntılar — her slayt için bir tane (fotoğraflardan azsa tekrar eder) */
const QUOTES = [
  'Sen, yazmayı bilmediğim şiirsin.',
  'Senin her fotoğrafın bir sanat eseri.',
  'Kamera seni neredeyse benim kadar seviyor.',
  'Kelimelerin ötesinde güzellik.',
  'Benim sonsuz ilham kaynağım 🌹',
  'Farklı bir şekilde parlıyorsun.',
  'Gördüğüm en güzel ruhsun.',
  'Her gülüş, bir armağan.',
  'En sevdiğim insan ❤️',
  'Dünyayı daha güzel yapıyorsun.',
  'Zahmetsizce sen. Mükemmel sen.',
  'Tekrar tekrar aşık oluyorum.',
];

/* Instagram kullanıcı adı ve biyografi */
const INSTA_USERNAME = 'my_beloved_girl';
const INSTA_BIO      = 'Dünyanın en güzel kızı ✨';
