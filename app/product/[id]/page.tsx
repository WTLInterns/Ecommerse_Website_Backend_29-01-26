'use client';

import React, { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';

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
    imageUrl2?: string;
    imageUrl3?: string;
    imageUrl4?: string;
    imageUrl5?: string;
    category?: string;
    reviews?: any[];
}

export default function ProductDetail({ params }: { params: { id: string } }) {
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [cartLoading, setCartLoading] = useState(false);
    const [cartMessage, setCartMessage] = useState('');
    
    const resolvedParams = use(Promise.resolve(params));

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

    const addToCart = async () => {
        // Check if user is logged in
        const token = localStorage.getItem('token');
        if (!token) {
            setCartMessage('Please login to add items to cart');
            setTimeout(() => setCartMessage(''), 3000);
            return;
        }

        setCartLoading(true);
        setCartMessage('');

        try {
            const response = await fetch(`http://localhost:8085/user/cart/add/${product.id}?quantity=${quantity}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setCartMessage('Product added to cart successfully!');
                // Reset quantity after successful addition
                setQuantity(1);
            } else if (response.status === 401) {
                // Token expired or invalid, clear it and redirect to login
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                setCartMessage('Session expired. Please login again.');
                setTimeout(() => {
                    window.location.href = '/auth/google';
                }, 2000);
            } else {
                const errorData = await response.json().catch(() => ({}));
                setCartMessage(`Failed to add to cart: ${errorData.message || 'Please try again'}`);
            }
        } catch (error) {
            console.error('Error adding to cart:', error);
            setCartMessage('Network error. Please try again.');
        } finally {
            setCartLoading(false);
            // Clear message after 3 seconds
            setTimeout(() => setCartMessage(''), 3000);
        }
    };

    const images = [
        product?.imageUrl,
        product?.imageUrl2,
        product?.imageUrl3,
        product?.imageUrl4,
        product?.imageUrl5
    ].filter(Boolean);

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                        display: 'inline-block', 
                        width: '48px', 
                        height: '48px', 
                        border: '4px solid #f3f3f3', 
                        borderTop: '4px solid #d97706', 
                        borderRadius: '50%', 
                        animation: 'spin 1s linear infinite' 
                    }}></div>
                    <p style={{ marginTop: '16px', color: '#6b7280' }}>Loading...</p>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div style={{ minHeight: '100vh', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                    <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827', marginBottom: '16px' }}>Product Not Found</h1>
                    <Link href="/" style={{ color: '#d97706', textDecoration: 'none', fontWeight: '500' }}>
                        Return to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'white', margin: 0, padding: 0 }}>
            {/* Simple Back Link - No Banner */}
            <div style={{ backgroundColor: 'white', borderBottom: '1px solid #e5e7eb' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '12px 16px' }}>
                    <Link href="/" style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        color: '#6b7280', 
                        textDecoration: 'none',
                        fontSize: '14px'
                    }}>
                        <ArrowLeft size={16} style={{ marginRight: '8px' }} />
                        Back
                    </Link>
                </div>
            </div>

            {/* Product Content - NO BANNER */}
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
                    {/* Product Image - NOT A BANNER */}
                    <div>
                        <div style={{ 
                            position: 'relative', 
                            backgroundColor: '#f9fafb', 
                            borderRadius: '8px', 
                            overflow: 'hidden',
                            width: '100%',
                            aspectRatio: '1'
                        }}>
                            <Image
                                src={images[selectedImage] || '/images/placeholder.jpg'} 
                                alt={product.productName || 'Product'}
                                fill
                                style={{ objectFit: 'contain' }}
                                priority
                            />
                            {product.discount && (
                                <div style={{
                                    position: 'absolute',
                                    top: '16px',
                                    left: '16px',
                                    backgroundColor: '#ef4444',
                                    color: 'white',
                                    padding: '4px 12px',
                                    borderRadius: '9999px',
                                    fontSize: '14px',
                                    fontWeight: 'bold'
                                }}>
                                    {product.discount}% OFF
                                </div>
                            )}
                        </div>
                        
                        {/* Thumbnails */}
                        {images.length > 1 && (
                            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                                {images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        style={{
                                            flexShrink: 0,
                                            width: '80px',
                                            height: '80px',
                                            borderRadius: '8px',
                                            overflow: 'hidden',
                                            border: selectedImage === index ? '2px solid #d97706' : '2px solid #e5e7eb',
                                            position: 'relative',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <Image
                                            src={image}
                                            alt={`Thumbnail ${index + 1}`}
                                            fill
                                            style={{ objectFit: 'contain' }}
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Details */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div>
                            <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#111827', marginBottom: '8px' }}>
                                {product.productName}
                            </h1>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} style={{ color: '#fbbf24', fill: '#fbbf24' }} />
                                ))}
                                <span style={{ marginLeft: '8px', fontSize: '14px', color: '#6b7280' }}>(4.5)</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                                <span style={{ fontSize: '36px', fontWeight: 'bold', color: '#d97706' }}>
                                    ₹{product.price}
                                </span>
                                {product.originalPrice && (
                                    <span style={{ fontSize: '20px', color: '#6b7280', textDecoration: 'line-through' }}>
                                        ₹{product.originalPrice}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Description</h3>
                            <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                                {product.description}
                            </p>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '8px' }}>Quantity</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '8px',
                                        border: '1px solid #d1d5db',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        backgroundColor: 'white'
                                    }}
                                >
                                    −
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                    style={{
                                        width: '80px',
                                        height: '40px',
                                        textAlign: 'center',
                                        border: '1px solid #d1d5db',
                                        borderRadius: '8px'
                                    }}
                                />
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '8px',
                                        border: '1px solid #d1d5db',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        backgroundColor: 'white'
                                    }}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {/* Cart Message */}
                            {cartMessage && (
                                <div style={{
                                    padding: '12px 16px',
                                    borderRadius: '8px',
                                    fontSize: '14px',
                                    fontWeight: '500',
                                    backgroundColor: cartMessage.includes('successfully') ? '#f0fdf4' : '#fef2f2',
                                    color: cartMessage.includes('successfully') ? '#166534' : '#dc2626',
                                    border: `1px solid ${cartMessage.includes('successfully') ? '#bbf7d0' : '#fecaca'}`
                                }}>
                                    {cartMessage}
                                </div>
                            )}
                            
                            <button 
                                onClick={addToCart}
                                disabled={cartLoading}
                                style={{
                                    width: '100%',
                                    backgroundColor: cartLoading ? '#92400e' : '#d97706',
                                    color: 'white',
                                    padding: '16px',
                                    borderRadius: '12px',
                                    fontSize: '18px',
                                    fontWeight: '600',
                                    cursor: cartLoading ? 'not-allowed' : 'pointer',
                                    border: 'none',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px',
                                    opacity: cartLoading ? 0.7 : 1
                                }}
                            >
                                {cartLoading ? (
                                    <>
                                        <div style={{
                                            width: '20px',
                                            height: '20px',
                                            border: '2px solid #ffffff',
                                            borderTop: '2px solid transparent',
                                            borderRadius: '50%',
                                            animation: 'spin 1s linear infinite'
                                        }}></div>
                                        <span>Adding...</span>
                                    </>
                                ) : (
                                    <>
                                        <ShoppingCart size={20} />
                                        <span>Add to Cart</span>
                                    </>
                                )}
                            </button>
                            <button style={{
                                width: '100%',
                                backgroundColor: '#111827',
                                color: 'white',
                                padding: '16px',
                                borderRadius: '12px',
                                fontSize: '18px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                border: 'none'
                            }}>
                                Buy Now
                            </button>
                        </div>

                        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '24px', fontSize: '14px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div>
                                    <span style={{ color: '#6b7280' }}>Category:</span>
                                    <span style={{ marginLeft: '8px', fontWeight: '500', color: '#111827' }}>{product.category}</span>
                                </div>
                                <div>
                                    <span style={{ color: '#6b7280' }}>Availability:</span>
                                    <span style={{ 
                                        marginLeft: '8px', 
                                        fontWeight: '500', 
                                        color: product.isActive === 'true' ? '#059669' : '#dc2626' 
                                    }}>
                                        {product.isActive === 'true' ? 'In Stock' : 'Out of Stock'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
