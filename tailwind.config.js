/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './src/stories/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primarylight: '#BABA9E',
        primary: '#43573C',
        primarydarklight: '#8AAC97',
        greendarklight: '#BAD4B7',
        primarygray: '#6B6B6B',
        surface: '#E8ECF3',
        surfacelight: '#F8FBFF',
        blackdark: '#2E3139',
        Gray: '#F6F5F4',
        Greenlight: '#EFFFF0',
        Red: '#FF513F',
        Green: '#08A045',
        blue: '#4C40F7',
        bluelight: '#4C40F70F',
        red: '#FF513F',
        redlight: '#FF513F0F',
        yellow: '#FFC030',
        yellowlight: '#FEF6E9',
        purplelight: '#F6EFFF',
        purple: '#8E4FFA',
        purpledark: '#7037B4',
        lightblue: '#4F85FA',
        lightgreen: '#32AF79',
        orangelight: '#FFEFEF',
        bluedark: '#409FF7',
        orangelight: '#FFEEE4',
      },
      padding: {
        '120px': '120px',
        '104px': '104px',
        '100px': '100px',
        '30px': '30px',
        '38px': '38px',
        '60px': '60px',
        '5px': '5px',
        '17px': '17px',
      },
      margin: {
        '120px': '120px',
        '100px': '100px',
        '60px': '60px',
        '30px': '30px',
        '35px': '35px',
        '18px': '18px'
      },
      borderRadius: {
        '20px': '20px',
        '10px': '10px',
      },
      fontSize: {
        '64px': '64px',
        '32px': '32px',
        '22px': '22px',
      },
      lineHeight: {
        '18px': '18px',
        '21px': '21px',
        '29px': '29px',
        '22px': '22px',
      },
      fontFamily: {
        Nunito: ['Nunito'],
      },
      width: {
        '85%': '85%',
        '30%': '30%',
        '55px': '55px',
        '332px': '332px',
        '363px': '363px',
        '18px': '18px',
        '200px': '200px',
        '270px': '270px',
        '30px': '30px',
        '1px': '1px',
        '423px': '423px',
        '360px': '360px',
        '90px': '90px',
        '50px': '50px',
        '478px': '478px',
        '336px': '336px',
        '196px': '196px'
      },
      height: {
        '617px': '617px',
        '55px': '55px',
        '1px': '1px',
        '18px': '18px',
        '30px': '30px',
        '90px': '90px',
        '50px': '50px',
        '478px': '478px',
        '336px': '336px',
        '196px': '196px'
      },
      minHeight: {
        '50px': '50px'
      },
      maxWidth: {
        '438px': '438px',
        '699px': '699px',
        '640px': '640px',
        '501px': '501px',
        '498px': '498px'
      },
      gap: {
        '30px': '30px',
        '25px': '25px',
      },
      opacity: {
        '12': '0.12',
        '14': '0.14',
        '27': '0.27'
      },
      boxShadow: {
        content: '0px 10px 30px 0px #0000004D',
        surfaceshadow: '0px 3px 35px 0px #00000033',
        dropdown: '0px 3px 25px 0px #0000001A',
      },
    },
  },
  plugins: [],
};
