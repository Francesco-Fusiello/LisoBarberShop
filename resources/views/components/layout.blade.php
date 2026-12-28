<html lang="it">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <link rel="icon" type="image/png" href="{{ asset('images/favicon.png') }}">

    @vite(['resources/css/app.css', 'resources/js/app.js'])

    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet">
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
    @if (request()->routeIs('admin.dashboard') && request('section') === 'tour')
    <link href="https://cdn.jsdelivr.net/npm/tom-select@2.3.1/dist/css/tom-select.bootstrap5.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/tom-select@2.3.1/dist/js/tom-select.complete.min.js"></script>
    @endif


    <title>@yield('title', 'Liso Barber Shop | Barbiere ad Andria')</title>
    <meta name="description" content="@yield('meta_description', 'Liso Barber Shop è il barbiere di riferimento ad Andria. Taglio uomo, barba e stile moderno. Prenota ora il tuo appuntamento.')">

    @if (request()->is('admin-dashboard', 'product-crud', 'gallery-manager'))
    <meta name="robots" content="noindex, nofollow">
    @else
    <meta name="robots" content="index, follow">
    @endif
    <meta name="author" content="Liso Barber Shop">
    <meta name="geo.region" content="IT-BT">
    <meta name="geo.placename" content="Andria">

    <meta property="og:title" content="@yield('title', 'Barbiere ad Andria | Liso Barber Shop')">
    <meta property="og:description" content="@yield('meta_description', 'Liso Barber Shop è il barbiere di riferimento ad Andria.')">
    <meta property="og:type" content="website">
    <link rel="canonical" href="{{ url()->current() }}">

    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:image" content="{{ asset('images/carouselHome/home2.webp') }}">
    <meta property="og:locale" content="it_IT">

</head>

<body>

    <livewire:cookie-banner />

    <x-navbar />

    <div class="min-vh-100">

        {{ $slot }}
    </div>

    <x-footer />



    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script>
        AOS.init({
            duration: 1000,
            once: true,
            offset: 300,
            easing: 'ease-out-cubic'
        });
    </script>

</body>

</html>