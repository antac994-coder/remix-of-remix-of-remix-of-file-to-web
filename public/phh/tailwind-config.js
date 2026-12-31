    tailwind.config = {
      theme: {
        extend: {
          colors: {
            pine: {
              deep: '#244c3f',
              DEFAULT: '#2e5f4f',
              mid: '#3a7360',
              soft: '#498a73'
            },
            paper: {
              light: '#f2eadc',
              DEFAULT: '#eae1cf',
              mid: '#dfd4bf',
              slip: '#e5d8c0'
            },
            silk: {
              gold: '#d4b57b',
              light: '#e2ca9e',
              dim: '#9c7e4b'
            },
            seal: {
              DEFAULT: '#9b2f2c',
              bright: '#aa3c38',
              deep: '#75221f'
            },
            ink: {
              DEFAULT: '#1e2d27',
              muted: '#46574f',
              light: '#f3ede0',
              mist: '#d8e2d9'
            }
          },
          fontFamily: {
            serif: ['"Noto Serif Variable"', '"Noto Serif"', '"PHH Han"', 'Georgia', 'serif'],
            cjk: ['"PHH Han"', 'serif'],
            sans: ['"Lexend Variable"', '"Be Vietnam Pro"', 'Inter', '"PHH Han"', 'system-ui', 'sans-serif']
          }
        }
      }
    };
