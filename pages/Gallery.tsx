import React, { useState } from 'react';
import { Heart, CheckCircle, Share2, Download, Filter } from 'lucide-react';
import { PhotoAsset } from '../types';

// Mock Data
const MOCK_PHOTOS: PhotoAsset[] = Array.from({ length: 12 }).map((_, i) => ({
    id: `photo-${i}`,
    url: `https://picsum.photos/800/800?random=${i}`,
    filename: `IMG_2024_${1000 + i}.jpg`,
    isSelected: false,
    rating: 0
}));

export const Gallery: React.FC = () => {
    const [photos, setPhotos] = useState<PhotoAsset[]>(MOCK_PHOTOS);
    const [filter, setFilter] = useState<'all' | 'selected'>('all');

    const toggleSelection = (id: string) => {
        setPhotos(photos.map(p => p.id === id ? { ...p, isSelected: !p.isSelected } : p));
    };

    const toggleRating = (id: string) => {
        setPhotos(photos.map(p => p.id === id ? { ...p, rating: p.rating === 5 ? 0 : 5 } : p));
    };

    const displayedPhotos = filter === 'all' ? photos : photos.filter(p => p.isSelected || p.rating > 0);
    const selectedCount = photos.filter(p => p.isSelected || p.rating > 0).length;

    return (
        <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Campanha de Verão 2024</h1>
                    <p className="text-slate-500">Acme Corp • 142 Fotos • 12 Selecionadas</p>
                </div>
                <div className="flex space-x-3">
                    <div className="flex bg-white rounded-lg border border-slate-200 p-1">
                        <button 
                            onClick={() => setFilter('all')}
                            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${filter === 'all' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                        >
                            Todas as Fotos
                        </button>
                        <button 
                            onClick={() => setFilter('selected')}
                            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${filter === 'selected' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                        >
                            Selecionadas ({selectedCount})
                        </button>
                    </div>
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2">
                        <Share2 size={16}/> Compartilhar com Cliente
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-2">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {displayedPhotos.map((photo) => (
                        <div key={photo.id} className="group relative aspect-square bg-slate-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all border border-transparent hover:border-indigo-500">
                            <img src={photo.url} alt={photo.filename} className="w-full h-full object-cover" />
                            
                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                            
                            {/* Top Controls */}
                            <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-xs text-white bg-black/50 px-2 py-1 rounded backdrop-blur-sm">{photo.filename}</span>
                            </div>

                            <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                    onClick={() => toggleRating(photo.id)}
                                    className={`p-1.5 rounded-full backdrop-blur-sm transition-colors ${photo.rating > 0 ? 'bg-rose-500 text-white' : 'bg-black/40 text-white hover:bg-rose-500'}`}
                                >
                                    <Heart size={16} fill={photo.rating > 0 ? "currentColor" : "none"} />
                                </button>
                                <button 
                                    onClick={() => toggleSelection(photo.id)}
                                    className={`p-1.5 rounded-full backdrop-blur-sm transition-colors ${photo.isSelected ? 'bg-emerald-500 text-white' : 'bg-black/40 text-white hover:bg-emerald-500'}`}
                                >
                                    <CheckCircle size={16} />
                                </button>
                            </div>

                            {/* Status Indicator (Always visible if selected) */}
                            {(photo.isSelected || photo.rating > 0) && (
                                <div className="absolute bottom-2 right-2 flex gap-1">
                                    {photo.rating > 0 && <div className="bg-rose-500 w-2 h-2 rounded-full ring-2 ring-white"></div>}
                                    {photo.isSelected && <div className="bg-emerald-500 w-2 h-2 rounded-full ring-2 ring-white"></div>}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}