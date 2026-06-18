const getSalesCoffee = async () => {
  try {
    const response = await fetch("https://raw.githubusercontent.com/DATA-DAWM/Datos/refs/heads/main/Coffee/Coffe_sales.xml");

    const result = await response.text();

    return {
      success: true,
      body: result,
    };

  } catch (error) {
    return {
      success: false,
      message: error.message,
      body: null,
    };
  }
};

export { getSalesCoffee };