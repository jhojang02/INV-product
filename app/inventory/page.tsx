"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, User, Settings, Plus, Edit, Trash2 } from "lucide-react"

interface Product {
  id: number
  name: string
  description?: string
  category: string
  provider: string
  salePrice: number
  purchasePrice: number
  stock: number
  location: string
  status: string
  image?: string
  barcode?: string
  createdAt: string
}

export default function InventoryPage() {
  const [currentView, setCurrentView] = useState("list")
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [providerFilter, setProviderFilter] = useState("all")
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [isAddingProduct, setIsAddingProduct] = useState(false)

  // Form state for adding/editing products
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    provider: "",
    salePrice: "",
    purchasePrice: "",
    stock: "",
    location: "",
    barcode: "",
    image: "",
  })

  useEffect(() => {
    const savedProducts = localStorage.getItem("vestidor_products")
    if (savedProducts) {
      const parsedProducts = JSON.parse(savedProducts)
      setProducts(parsedProducts)
      setFilteredProducts(parsedProducts)
    } else {
      // Initialize with sample data
      const initialProducts: Product[] = [
        {
          id: 1,
          name: "Camisa de Algodón",
          description: "Camisa casual de algodón 100%",
          category: "Camisas",
          provider: "Proveedor A",
          salePrice: 47.99,
          purchasePrice: 25.0,
          stock: 15,
          location: "A1",
          status: "Activo",
          image: "/beige-cotton-shirt.png",
          createdAt: new Date().toISOString(),
        },
        {
          id: 2,
          name: "Pantalón Chino",
          description: "Pantalón chino casual",
          category: "Pantalones",
          provider: "Proveedor B",
          salePrice: 65.99,
          purchasePrice: 35.0,
          stock: 8,
          location: "B2",
          status: "Activo",
          image: "/brown-chino-pants.png",
          createdAt: new Date().toISOString(),
        },
        {
          id: 3,
          name: "Vestido de Verano",
          description: "Vestido ligero para verano",
          category: "Vestidos",
          provider: "Proveedor C",
          salePrice: 85.99,
          purchasePrice: 45.0,
          stock: 12,
          location: "C1",
          status: "Activo",
          image: "/summer-dress-beige.png",
          createdAt: new Date().toISOString(),
        },
        {
          id: 4,
          name: "Chaqueta de Cuero",
          description: "Chaqueta de cuero genuino",
          category: "Chaquetas",
          provider: "Proveedor A",
          salePrice: 150.99,
          purchasePrice: 80.0,
          stock: 5,
          location: "D3",
          status: "Activo",
          image: "/black-leather-jacket.png",
          createdAt: new Date().toISOString(),
        },
      ]
      setProducts(initialProducts)
      setFilteredProducts(initialProducts)
      localStorage.setItem("vestidor_products", JSON.stringify(initialProducts))
    }
  }, [])

  useEffect(() => {
    const filtered = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = categoryFilter === "all" || product.category === categoryFilter
      const matchesProvider = providerFilter === "all" || product.provider === providerFilter

      return matchesSearch && matchesCategory && matchesProvider
    })

    setFilteredProducts(filtered)
  }, [products, searchTerm, categoryFilter, providerFilter])

  useEffect(() => {
    localStorage.setItem("vestidor_products", JSON.stringify(products))
  }, [products])

  const handleFormChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.category || !formData.salePrice) {
      alert("Por favor completa los campos requeridos")
      return
    }

    const newProduct: Product = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      category: formData.category,
      provider: formData.provider || "Sin proveedor",
      salePrice: Number.parseFloat(formData.salePrice),
      purchasePrice: Number.parseFloat(formData.purchasePrice) || 0,
      stock: Number.parseInt(formData.stock) || 0,
      location: formData.location || "Sin ubicación",
      status: "Activo",
      barcode: formData.barcode,
      image: formData.image,
      createdAt: new Date().toISOString(),
    }

    setProducts((prev) => [...prev, newProduct])
    resetForm()
    setIsAddingProduct(false)
    setCurrentView("admin")
  }

  const handleEditProduct = (e: React.FormEvent) => {
    e.preventDefault()

    if (!editingProduct || !formData.name || !formData.category || !formData.salePrice) {
      alert("Por favor completa los campos requeridos")
      return
    }

    const updatedProduct: Product = {
      ...editingProduct,
      name: formData.name,
      description: formData.description,
      category: formData.category,
      provider: formData.provider || "Sin proveedor",
      salePrice: Number.parseFloat(formData.salePrice),
      purchasePrice: Number.parseFloat(formData.purchasePrice) || 0,
      stock: Number.parseInt(formData.stock) || 0,
      location: formData.location || "Sin ubicación",
      barcode: formData.barcode,
      image: formData.image,
    }

    setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? updatedProduct : p)))
    resetForm()
    setEditingProduct(null)
    setCurrentView("admin")
  }

  const handleDeleteProduct = (id: number) => {
    if (confirm("¿Estás seguro de que quieres eliminar este producto?")) {
      setProducts((prev) => prev.filter((p) => p.id !== id))
    }
  }

  const startEditProduct = (product: Product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      description: product.description || "",
      category: product.category,
      provider: product.provider,
      salePrice: product.salePrice.toString(),
      purchasePrice: product.purchasePrice.toString(),
      stock: product.stock.toString(),
      location: product.location,
      barcode: product.barcode || "",
      image: product.image || "",
    })
    setCurrentView("edit")
  }

  const startAddProduct = () => {
    resetForm()
    setIsAddingProduct(true)
    setCurrentView("edit")
  }

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      category: "",
      provider: "",
      salePrice: "",
      purchasePrice: "",
      stock: "",
      location: "",
      barcode: "",
      image: "",
    })
    setEditingProduct(null)
    setIsAddingProduct(false)
  }

  const categories = [...new Set(products.map((p) => p.category))]
  const providers = [...new Set(products.map((p) => p.provider))]

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <div className="w-64 bg-white border-r border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-6 h-6 bg-gray-800 rounded"></div>
          <span className="text-sm text-gray-600">El Vestidor</span>
        </div>

        <nav className="space-y-2">
          <button
            onClick={() => setCurrentView("list")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              currentView === "list" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            Inventario de Productos
          </button>
          <button
            onClick={() => setCurrentView("grid")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              currentView === "grid" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            Vista de Productos
          </button>
          <button
            onClick={startAddProduct}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              currentView === "edit" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            {isAddingProduct ? "Añadir Producto" : "Editar Producto"}
          </button>
          <button
            onClick={() => setCurrentView("admin")}
            className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
              currentView === "admin" ? "bg-blue-50 text-blue-700" : "text-gray-700 hover:bg-gray-50"
            }`}
          >
            Vista Administrador
          </button>
        </nav>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <button
            onClick={() => {
              localStorage.removeItem("vestidor_user")
              window.location.href = "/"
            }}
            className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64 h-10 border-gray-200 rounded-lg"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Settings className="w-5 h-5 text-gray-600" />
            <User className="w-5 h-5 text-gray-600" />
          </div>
        </div>

        {/* List View */}
        {currentView === "list" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold text-gray-900">Inventario de Productos</h1>
              <Button onClick={startAddProduct} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Añadir Producto
              </Button>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="flex items-center gap-4 p-4 border-b border-gray-200">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={providerFilter} onValueChange={setProviderFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Proveedor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    {providers.map((provider) => (
                      <SelectItem key={provider} value={provider}>
                        {provider}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Producto
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Precio
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Stock
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Estado
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${product.salePrice}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.stock}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              product.stock > 10
                                ? "bg-green-100 text-green-800"
                                : product.stock > 0
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                            }`}
                          >
                            {product.stock > 10 ? "Stock" : product.stock > 0 ? "Mínimo" : "Agotado"}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <button
                              onClick={() => startEditProduct(product)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Grid View */}
        {currentView === "grid" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold text-gray-900">Inventario de Productos</h1>
              <div className="flex items-center gap-4">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={startAddProduct} className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Añadir Producto
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <img
                    src={product.image || "/placeholder.svg?height=200&width=200"}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{product.category}</p>
                    <p className="text-lg font-semibold text-gray-900 mb-2">${product.salePrice}</p>
                    <p className="text-sm text-gray-500 mb-3">Stock: {product.stock}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEditProduct(product)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-3 rounded-lg transition-colors"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="bg-red-600 hover:bg-red-700 text-white text-sm py-2 px-3 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Edit/Add Product Form */}
        {currentView === "edit" && (
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-6">
              {isAddingProduct ? "Añadir Producto" : "Editar Producto"}
            </h1>

            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <form onSubmit={isAddingProduct ? handleAddProduct : handleEditProduct} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nombre del Producto *</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => handleFormChange("name", e.target.value)}
                    className="w-full h-10 border-gray-200 rounded-lg"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleFormChange("description", e.target.value)}
                    rows={4}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Categoría *</label>
                    <Select value={formData.category} onValueChange={(value) => handleFormChange("category", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Camisas">Camisas</SelectItem>
                        <SelectItem value="Pantalones">Pantalones</SelectItem>
                        <SelectItem value="Vestidos">Vestidos</SelectItem>
                        <SelectItem value="Chaquetas">Chaquetas</SelectItem>
                        <SelectItem value="Calzado">Calzado</SelectItem>
                        <SelectItem value="Accesorios">Accesorios</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Proveedor</label>
                    <Input
                      value={formData.provider}
                      onChange={(e) => handleFormChange("provider", e.target.value)}
                      className="w-full h-10 border-gray-200 rounded-lg"
                      placeholder="Nombre del proveedor"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Precio de Venta *</label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.salePrice}
                      onChange={(e) => handleFormChange("salePrice", e.target.value)}
                      className="w-full h-10 border-gray-200 rounded-lg"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Precio de Compra</label>
                    <Input
                      type="number"
                      step="0.01"
                      value={formData.purchasePrice}
                      onChange={(e) => handleFormChange("purchasePrice", e.target.value)}
                      className="w-full h-10 border-gray-200 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Cantidad en Stock</label>
                    <Input
                      type="number"
                      value={formData.stock}
                      onChange={(e) => handleFormChange("stock", e.target.value)}
                      className="w-full h-10 border-gray-200 rounded-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ubicación</label>
                    <Input
                      value={formData.location}
                      onChange={(e) => handleFormChange("location", e.target.value)}
                      className="w-full h-10 border-gray-200 rounded-lg"
                      placeholder="Ej: A1, B2, C3"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Código de Barras</label>
                    <Input
                      value={formData.barcode}
                      onChange={(e) => handleFormChange("barcode", e.target.value)}
                      className="w-full h-10 border-gray-200 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">URL de Imagen</label>
                  <Input
                    value={formData.image}
                    onChange={(e) => handleFormChange("image", e.target.value)}
                    className="w-full h-10 border-gray-200 rounded-lg"
                    placeholder="https://ejemplo.com/imagen.jpg"
                  />
                </div>

                <div className="flex justify-end gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      resetForm()
                      setCurrentView("admin")
                    }}
                    className="px-6 bg-transparent"
                  >
                    Cancelar
                  </Button>
                  <Button type="submit" className="px-6 bg-blue-600 hover:bg-blue-700 text-white">
                    {isAddingProduct ? "Crear Producto" : "Guardar Cambios"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Administrator View */}
        {currentView === "admin" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-semibold text-gray-900">Vista Administrador</h1>
              <Button onClick={startAddProduct} className="bg-green-600 hover:bg-green-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Crear Producto
              </Button>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="flex items-center gap-4 p-4 border-b border-gray-200">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Categoría" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={providerFilter} onValueChange={setProviderFilter}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Proveedor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    {providers.map((provider) => (
                      <SelectItem key={provider} value={provider}>
                        {provider}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nombre del Producto
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Categoría
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Proveedor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Precio de Venta
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Precio de Compra
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Stock
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ubicación
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Estado
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {product.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.category}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.provider}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${product.salePrice}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${product.purchasePrice}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.stock}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.location}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                            {product.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex gap-2">
                            <button
                              onClick={() => startEditProduct(product)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    Mostrando {filteredProducts.length} de {products.length} productos
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
