'use client';

import React, { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ShoppingCart, Heart, Share2, Star, Truck, Shield, RefreshCw } from 'lucide-react';

interface Product {
    id?: string;
    productName?: string;
    price?: string;
    originalPrice?: string;
    discount?: string;
    quantity?: number;
    isActive?: string;
    description?: string;
    imageUrl?: string;
    imagePublicId?: string;
    imageUrl2?: string;
    imagePublicId2?: string;
    imageUrl3?: string;
    imagePublicId3?: string;
    imageUrl4?: string;
    imagePublicId4?: string;
    imageUrl5?: string;
    imagePublicId5?: string;
    category?: string;
    date?: string;
    time?: string;
    reviews?: any[];
}

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);
    
    const resolvedParams = use(params);

    useEffect(() => {
        fetchProduct();
    }, [resolvedParams.id]);

    const fetchProduct = async () => {
        try {
            const response = await fetch(`/api/proxy/public/getProductById/${resolvedParams.id}`);
            const data = await response.json();
            setProduct(data);
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    };

    const images = [
        product?.imageUrl,
        product?.imageUrl2,
        product?.imageUrl3,
        product?.imageUrl4,
        product?.imageUrl5
    ].filter(Boolean);

    const handleAddToCart = () => {
        // Add to cart logic here
        console.log('Added to cart:', product?.productName, 'Quantity:', quantity);
    };

    const handleBuyNow = () => {
        // Buy now logic here
        console.log('Buy now:', product?.productName, 'Quantity:', quantity);
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: product?.productName,
                text: product?.description,
                url: window.location.href
            });
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
                    <p className="mt-4 text-gray-600">Loading product details...</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
                    <Link href="/" className="text-amber-600 hover:text-amber-700 font-medium">
                        Return to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
            {/* Navigation */}
            <nav className="bg-white shadow-sm sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link href="/" className="flex items-center space-x-2 text-amber-600 hover:text-amber-700">
                            <ArrowLeft className="w-5 h-5" />
                            <span className="font-medium">Back</span>
                        </Link>
                        <div className="flex items-center space-x-4">
                            <button 
                                onClick={() => setIsWishlisted(!isWishlisted)}
                                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                            >
                                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                            </button>
                            <button 
                                onClick={handleShare}
                                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                            >
                                <Share2 className="w-5 h-5 text-gray-600" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Product Images */}
                    <div className="space-y-4">
                        <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl">
                            <div className="aspect-square relative">
                                <Image
                                    src={images[selectedImage] || '/images/placeholder.jpg'}
                                    alt={product.productName}
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                                {product.discount && (
                                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                                        {product.discount}% OFF
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        {/* Thumbnail Gallery */}
                        <div className="flex space-x-2 overflow-x-auto pb-2">
                            {images.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                                        selectedImage === index 
                                            ? 'border-amber-500 shadow-lg' 
                                            : 'border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    <Image
                                        src={image || '/images/placeholder.jpg'}
                                        alt={`${product.productName} ${index + 1}`}
                                        fill
                                        className="object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="space-y-6">
                        {/* Product Title */}
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                                {product.productName}
                            </h1>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                                    ))}
                                    <span className="ml-2 text-sm text-gray-600">(4.5)</span>
                                </div>
                                <span className="text-sm text-gray-500">|</span>
                                <span className="text-sm text-gray-600">
                                    {product.reviews?.length || 0} Reviews
                                </span>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="space-y-2">
                            <div className="flex items-baseline space-x-3">
                                <span className="text-4xl font-bold text-amber-600">
                                    ₹{product.price}
                                </span>
                                {product.originalPrice && (
                                    <span className="text-xl text-gray-500 line-through">
                                        ₹{product.originalPrice}
                                    </span>
                                )}
                            </div>
                            {product.discount && (
                                <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                                    You save ₹{(parseFloat(product.originalPrice || '0') - parseFloat(product.price || '0')).toFixed(2)}
                                </div>
                            )}
                        </div>

                        {/* Description */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {/* Quantity Selector */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quantity</h3>
                            <div className="flex items-center space-x-3">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                >
                                    <span className="text-xl">−</span>
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                    className="w-20 h-10 text-center border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                />
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                >
                                    <span className="text-xl">+</span>
                                </button>
                                <span className="text-sm text-gray-500 ml-4">
                                    {product.quantity} available
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">
                            <button
                                onClick={handleAddToCart}
                                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-amber-600 hover:to-amber-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                <span>Add to Cart</span>
                            </button>
                            <button
                                onClick={handleBuyNow}
                                className="w-full bg-gradient-to-r from-gray-900 to-gray-800 text-white py-4 rounded-xl font-semibold text-lg hover:from-gray-800 hover:to-gray-700 transform hover:scale-[1.02] transition-all duration-200 shadow-lg"
                            >
                                Buy Now
                            </button>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
                            <div className="flex items-center space-x-3 p-3 bg-amber-50 rounded-lg">
                                <Truck className="w-5 h-5 text-amber-600" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Free Delivery</p>
                                    <p className="text-xs text-gray-600">On orders above ₹999</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-3 bg-amber-50 rounded-lg">
                                <Shield className="w-5 h-5 text-amber-600" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Secure Payment</p>
                                    <p className="text-xs text-gray-600">100% Protected</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3 p-3 bg-amber-50 rounded-lg">
                                <RefreshCw className="w-5 h-5 text-amber-600" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Easy Returns</p>
                                    <p className="text-xs text-gray-600">7 Days Policy</p>
                                </div>
                            </div>
                        </div>

                        {/* Product Info */}
                        <div className="border-t pt-6">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="text-gray-500">Category:</span>
                                    <span className="ml-2 font-medium text-gray-900">{product.category}</span>
                                </div>
                                <div>
                                    <span className="text-gray-500">Availability:</span>
                                    <span className={`ml-2 font-medium ${product.isActive === 'true' ? 'text-green-600' : 'text-red-600'}`}>
                                        {product.isActive === 'true' ? 'In Stock' : 'Out of Stock'}
                                    </span>
                                </div>
                                <div>
                                    <span className="text-gray-500">Product ID:</span>
                                    <span className="ml-2 font-medium text-gray-900">{product.id}</span>
                                </div>
                                <div>
                                    <span className="text-gray-500">Added on:</span>
                                    <span className="ml-2 font-medium text-gray-900">{product.date}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
