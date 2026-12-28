<?php

use App\Models\Product;
use App\Livewire\ReviewForm;
use App\Livewire\ReviewList;
use App\Livewire\ProductCrud;
use Laravel\Fortify\Features;
use App\Livewire\AdminDashboard;
use App\Livewire\GalleryManager;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PageController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;



Route::get('/', [PageController::class, 'home'])->name('home');

Route::get('/listino', [PageController::class, 'priceList'])->name('priceList');

Route::get('/prodotti',[PageController::class, 'products'])->name('products');

Route::get('/servizi', [PageController::class, 'services'])->name('services');

Route::get('/product-crud', ProductCrud::class)->middleware('custom.auth');

Route::get('/products/{product}', [PageController::class, 'showProduct'])->name('products.show');

Route::get('/gallery-manager', GalleryManager::class)->middleware('custom.auth');

Route::get('/user/gallery', [PageController::class, 'showGallery'])->name('user.gallery');

Route::get('/tour', [PageController::class, 'tour'])->name('tour');

Route::get('/chi/siamo', [PageController::class, 'chiSiamo'])->name('chiSiamo');

Route::get('/contatti',[PageController::class, 'contatti'])->name('contatti');

Route::get('/admin-dashboard', AdminDashboard::class)->middleware('custom.auth')->name('admin.dashboard');

Route::post('/login', [AuthenticatedSessionController::class, 'store']);

Route::get('/recensioni', ReviewList::class)->name('recensioni.index');

Route::get('/search-products', function (\Illuminate\Http\Request $request) {
    $query = $request->get('q');

    $products = Product::query()
        ->where('name', 'like', "%$query%")
        ->orWhere('description', 'like', "%$query%")
        ->get();

    return response()->json($products);
});

Route::view('/privacy-policy', 'privacy-policy')->name('privacy-policy');

Route::view('/cookie-policy', 'cookie-policy')->name('cookie-policy');

Route::get('/sitemap.xml', function () {

    $urls = [
        route('home'),
        route('priceList'),
        route('products'),
        route('services'),
        route('user.gallery'),
        route('tour'),
        route('chiSiamo'),
        route('contatti'),
        route('recensioni.index'),
        route('privacy-policy'),
        route('cookie-policy'),
    ];

    $products = Product::all();

    return response()->view('sitemap', compact('urls', 'products'))
        ->header('Content-Type', 'application/xml');

})->name('sitemap');






