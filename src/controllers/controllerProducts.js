const Products = require("../models/modelProducts");


/**
 * @swagger
 * /products:
 *   get:
 *     description: Obtener todos los productos
 *     produces:
 *       - application/json
 *     responses:        
 *       200:
 *         description: Productos obtenidos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 *       404:
 *         description: No se encontraron productos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       default:
 *         description: Error inesperado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error    
 */
const getProducts = async (req, res) => {
  try {
    const products = await Products.findAll();
    if (products.length === 0) {
      res.status(404).json({ error: "No products found" });
      return;
    }
    res.status(200).json(products);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error getting products", description: error.message });
  }
};

/**
 * @swagger
 * /products:
 *   post:
 *     description: Crear un nuevo producto
 *     produces:
 *       - application/json
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:                
 *               ProductName:
 *                 type: string
 *                 description: Nombre del producto
 *               SupplierID:
 *                 type: integer
 *                 description: ID del proveedor
 *               CategoryID:
 *                 type: integer
 *                 description: ID de la categoría
 *               QuantityPerUnit:
 *                 type: string
 *                 description: Cantidad de unidades por producto
 *               UnitPrice:
 *                 type: number
 *                 description: Precio unitario del producto
 *               UnitsInStock:
 *                 type: integer
 *                 description: Cantidad de unidades en stock
 *               UnitsOnOrder:
 *                 type: integer
 *                 description: Cantidad de unidades en pedido
 *               ReorderLevel:
 *                 type: integer
 *                 description: Nivel de reorden
 *               Discontinued:
 *                 type: boolean
 *                 description: Producto discontinuado
 *     responses:        
 *       201:
 *         description: Producto creado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Mensaje de creación
 *                 product:
 *                   $ref: '#/components/schemas/Product'
 *       400:
 *         description: Error de validación
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       default:
 *         description: Error inesperado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string         
 *                   description: Descripción del error       
 */
const createProduct = async (req, res) => {
  try {
    const {
      ProductName,
      SupplierID,
      CategoryID,
      QuantityPerUnit,
      UnitPrice,
      UnitsInStock,
      UnitsOnOrder,
      ReorderLevel,
      Discontinued,
    } = req.body;
    if (!ProductName || !UnitPrice) {
      res
        .status(400)
        .json({
          error: "Missing required fields",
          description: "ProductName and UnitPrice are required",
        });
      return;
    }
    const productDuplicate = await Products.findOne({ where: { ProductName } });
    if (productDuplicate) {
      res
        .status(400)
        .json({
          error: "Duplicate product",
          description: "Product already exists",
        });
      return;
    }
    const product = await Products.create({
      ProductName,
      SupplierID,
      CategoryID,
      QuantityPerUnit,
      UnitPrice,
      UnitsInStock,
      UnitsOnOrder,
      ReorderLevel,
      Discontinued,
    });
    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error creating product", description: error.message });
  }
};

/**
 * @swagger
 * /products/bulk:
 *   post:
 *     description: Crear masivamente un nuevo producto
 *     produces:
 *       - application/json
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: array
 *             items:
 *               type: object
 *               properties:                
 *                 productName:
 *                   type: string
 *                   description: Nombre del producto
 *                 supplierID:
 *                   type: integer
 *                   description: ID del proveedor
 *                 categoryID:
 *                   type: integer
 *                   description: ID de la categoría
 *                 quantityPerUnit:
 *                   type: string
 *                   description: Cantidad de unidades por producto
 *                 unitPrice:
 *                   type: number
 *                   description: Precio unitario del producto
 *                 unitsInStock:
 *                   type: integer
 *                   description: Cantidad de unidades en stock
 *                 unitsOnOrder:                  
 *                   type: integer
 *                   description: Cantidad de unidades en pedido
 *                 reorderLevel:
 *                   type: integer
 *                   description: Nivel de reorden
 *                 discontinued:
 *                   type: boolean
 *                   description: Producto discontinuado
 *     responses:        
 *       201:
 *         description: Productos creados
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Mensaje de creación
 *                 result:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Product'
 *       400:
 *         description: Error de validación
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object                
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       default:
 *         description: Error inesperado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string         
 *                   description: Descripción del error       
 */
const bulkCreateProducts = async (req, res) => {
  const bulkProducts = req.body;
  const productsDB = await Products.findAll();
  const result = [];
  try {
    for (let i = 0; i < bulkProducts.length; i++) {
      let datos = productsDB.filter(
        (item) => item.ProductName === bulkProducts[i].ProductName
      );

      if (datos.length === 0) {
        datos = result.filter(
          (item) => item.ProductName === bulkProducts[i].ProductName
        );
      }

      if (datos.length === 0) {
        result.push(bulkProducts[i]);
      }
    }

    if (result.length === 0) {
      res
        .status(404)
        .json({ message: "The products already exist in the database" });
    } else {
      await Products.bulkCreate(result);
      res.status(201).json({ message: "Products loaded successfully", result });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error when uploading products in bulk" }, error);
  }
};

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     description: Obtener un producto por ID
 *     produces:
 *       - application/json
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del producto
 *     responses:        
 *       200:
 *         description: Producto obtenido
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Mensaje de creación
 *                 product:
 *                   $ref: '#/components/schemas/Product'
 *       404:
 *         description: Producto no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:            
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       default:        
 *         description: Error inesperado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string         
 *                   description: Descripción del error       
 */
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Products.findByPk(id);
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.status(200).json({ message: "Product found", product });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error getting product", description: error.message });
  }
};

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     description: Actualizar un producto por ID
 *     produces:        
 *       - application/json
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del producto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:                
 *               productName:
 *                 type: string
 *                 description: Nombre del producto
 *               supplierID:
 *                 type: integer
 *                 description: ID del proveedor
 *               categoryID:
 *                 type: integer
 *                 description: ID de la categoría
 *               quantityPerUnit:
 *                 type: string
 *                 description: Cantidad de unidades por producto
 *               unitPrice:
 *                 type: number
 *                 description: Precio unitario del producto
 *               unitsInStock:
 *                 type: integer
 *                 description: Cantidad de unidades en stock
 *               unitsOnOrder:                  
 *                 type: integer                
 *                 description: Cantidad de unidades en pedido
 *               reorderLevel:
 *                 type: integer
 *                 description: Nivel de reorden
 *               discontinued:
 *                 type: boolean
 *                 description: Producto discontinuado
 *     responses:        
 *       200:
 *         description: Producto actualizado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Mensaje de creación
 *                 product:
 *                   $ref: '#/components/schemas/Product'
 *       404:
 *         description: Producto no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:            
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       default:        
 *         description: Error inesperado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string         
 *                   description: Descripción del error       
 */
const updateProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      ProductName,
      UnitPrice,
      SupplierID,
      CategoryID,
      QuantityPerUnit,
      UnitsInStock,
      UnitsOnOrder,
      ReorderLevel,
      Discontinued,
    } = req.body;
    const product = await Products.findByPk(id);
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    if (ProductName) product.ProductName = ProductName;
    if (UnitPrice) product.UnitPrice = UnitPrice;
    if (CategoryID) product.CategoryID = CategoryID;
    if (SupplierID) product.SupplierID = SupplierID;
    if (QuantityPerUnit) product.QuantityPerUnit = QuantityPerUnit;
    if (UnitsInStock) product.UnitsInStock = UnitsInStock;
    if (UnitsOnOrder) product.UnitsOnOrder = UnitsOnOrder;
    if (ReorderLevel) product.ReorderLevel = ReorderLevel;
    if (Discontinued) product.Discontinued = Discontinued;

    await product.save();
    res.status(200).json({ message: "Product updated successfully", product });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error updating product", description: error.message });
  }
};

/**
 * @swagger
 * /products/{id}:
 *   delete:        
 *     description: Eliminar un producto por ID
 *     produces:
 *       - application/json
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: ID del producto
 *     responses:        
 *       200:
 *         description: Producto eliminado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   description: Mensaje de creación
 *       404:
 *         description: Producto no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       500:
 *         description: Error interno del servidor
 *         content:            
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   description: Descripción del error
 *                 description:
 *                   type: string
 *                   description: Descripción del error
 *       default:        
 *         description: Error inesperado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string         
 *                   description: Descripción del error       
 */
const deleteProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Products.findByPk(id);
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    await product.destroy();
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Error deleting product", description: error.message });
  }
};

module.exports = {
  getProducts,
  createProduct,
  bulkCreateProducts,
  getProductById,
  updateProductById,
  deleteProductById,
};

