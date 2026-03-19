import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../utils/api";
import axios from "axios";

export default function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    brand: "",
    stock: "",
    description: "",
    discount: "",
  });

  const [mainImage, setMainImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  
  const [preview, setPreview] = useState(null);
  const [multiPreview, setMultiPreview] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Cloudinary credentials
  const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "ds2rbbntn";
  const CLOUDINARY_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "unsigned_preset";

  useEffect(() => {
      const loadProduct = async () => {
          try {
              const res = await api.get(`/product/${id}`);
              const data = res.data;
              setForm({
                  name: data.name || "",
                  price: data.price || "",
                  category: data.category || "",
                  brand: data.brand || "",
                  stock: data.stock || "",
                  description: data.description || "",
                  discount: data.discount || "",
              });
              if(data.image) {
                  setPreview(data.image);
                  setMainImage(data.image); // retain original string
              }
              if(data.images && data.images.length > 0) {
                  setMultiPreview(data.images);
                  setGalleryImages(data.images);
              }
          } catch (err) {
              alert("Failed to load product");
              navigate("/admin/products");
          } finally {
              setFetching(false);
          }
      };
      loadProduct();
  }, [id, navigate]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setMainImage(file);
  };

  const handleMultiImages = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setMultiPreview(urls);
    setGalleryImages(files);
  };

  const uploadImageToCloudinary = async (fileOrUrl) => {
      // Skip upload if it's already a string URL from DB
      if (typeof fileOrUrl === 'string') return fileOrUrl;

      const data = new FormData();
      data.append("file", fileOrUrl);
      data.append("upload_preset", CLOUDINARY_PRESET);
      try {
          const res = await axios.post(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, data);
          return res.data.secure_url;
      } catch (err) {
          console.error("Cloudinary Upload Error:", err);
          return null;
      }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let primaryImgUrl = "";
      let galleryImgUrls = [];

      if (mainImage) {
          primaryImgUrl = await uploadImageToCloudinary(mainImage);
          if(!primaryImgUrl) throw new Error("Main image upload failed.");
      }

      if (galleryImages.length > 0) {
          const uploadedGallery = await Promise.all(galleryImages.map(img => uploadImageToCloudinary(img)));
          galleryImgUrls = uploadedGallery.filter(url => url !== null);
      }

      const payload = {
          ...form,
          image: primaryImgUrl,
          images: galleryImgUrls
      };

      await api.put(`/admin/product/${id}`, payload);

      alert("✅ Product Successfully Updated!");
      navigate("/admin/products");
    } catch (err) {
      console.error(err);
      alert(`❌ Update Failed: ${err.message}`);
    } finally {
        setLoading(false);
    }
  };

  if (fetching) return <div className="p-8 text-gray-500 font-bold">Loading product details...</div>;

  return (
    <div className="p-8 max-w-5xl">
      <h2 className="text-[22px] font-bold mb-6 text-gray-800">Edit Product Advanced</h2>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 grid grid-cols-2 gap-6">
        <input 
            placeholder="Product Name" 
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} 
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
        />
        <input 
            placeholder="Price (₹)" 
            type="number" 
            required
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })} 
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
        />

        <select 
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm text-gray-700" 
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            required
        >
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Mobiles">Mobiles</option>
          <option value="Laptops">Laptops</option>
          <option value="Accessories">Accessories</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
          <option value="Beauty">Beauty</option>
        </select>

        <input 
            placeholder="Brand Name" 
            type="text" 
            required
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })} 
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
        />

        <input 
            placeholder="Stock Quantity" 
            type="number" 
            required
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })} 
            className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
        />
        
        <div className="relative">
            <input 
                placeholder="Discount %" 
                type="number" 
                value={form.discount}
                onChange={(e) => setForm({ ...form, discount: e.target.value })} 
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
            />
        </div>

        <textarea
          placeholder="Detailed Product Description"
          required
          rows="4"
          value={form.description}
          className="col-span-2 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm resize-none"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <div className="p-4 border border-dashed border-gray-300 rounded-xl bg-gray-50/50">
          <label className="block mb-2 font-semibold text-gray-700 text-sm">Update Main Image (Optional)</label>
          <input type="file" onChange={handleImageUpload} className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 transition-all cursor-pointer" />
          {preview && <img src={preview} className="w-24 mt-4 rounded-lg shadow-sm border border-gray-200" alt="Preview"/>}
        </div>

        <div className="p-4 border border-dashed border-gray-300 rounded-xl bg-gray-50/50">
          <label className="block mb-2 font-semibold text-gray-700 text-sm">Update Gallery (Replaces existing)</label>
          <input type="file" multiple onChange={handleMultiImages} className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 transition-all cursor-pointer" />
          <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
            {multiPreview.map((img, i) => (
              <img key={i} src={img} className="w-16 h-16 object-cover rounded-md shadow-sm border border-gray-200" alt="Gallery Preview" />
            ))}
          </div>
        </div>

        <div className="col-span-2 mt-4">
          <button type="submit" disabled={loading} className={`w-full bg-[#fb641b] hover:bg-orange-600 text-white font-bold py-3.5 rounded-lg shadow-sm transform active:scale-[0.99] transition-all flex justify-center items-center gap-2 ${loading ? 'opacity-70 cursor-wait' : ''}`}>
            {loading ? "⏳ Updating Product Database..." : "💾 Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
