'use strict';

const getSalesCoffee = async () => {
  try {
    const response = await fetch("https://raw.githubusercontent.com/DATA-DAWM/Datos/refs/heads/main/Coffee/Coffe_sales.xml");

    if (!response.ok) {
      throw new Error("No se pudo obtener el XML");
    }

    const result = await response.text();
    const parser = new DOMParser();

    const xml = parser.parseFromString(result, "application/xml");

    return {
      success: true,
      body: xml,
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