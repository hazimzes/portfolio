<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Illuminate\Support\Facades\Mail;
use App\Mail\ContactMail;

class HomeController extends Controller
{
    public function index(): View
    {
        $projects = [
            [
                'id'          => 'live-monitoring-platform',
                'title'       => 'LIVE MONITORING PLATFORM',
                'description' => 'Modular device-monitoring platform covering company access, incidents, live streams, approvals, verification and subscriptions.',
                'details'     => 'Delivered end-to-end features for TrackerHero through the K-Youth Program using Laravel, React/Inertia, MySQL and Redis. Built modular APIs, migrations, queues, events, role-based access, automated tests and device monitoring workflows.',
                'role'        => 'Full Stack Developer',
                'challenges'  => 'Connecting real device protocols and live-stream workflows while keeping access, feature limits and incident monitoring reliable across a modular platform.',
                'image'       => asset('images/projects/live-monitoring-platform/monitoring.png'),
                'src'         => null,
                'live'        => 'https://grouphijrah.com.my/', // ← paste corporate website URL
                'tags'        => ['Laravel', 'React/Inertia', 'MySQL', 'Redis', 'REST API'],
                'year'        => '2026',
                'gallery'     => [],
            ],
            [
                'id'          => 'tender-platform',
                'title'       => 'TENDER PLATFORM',
                'description' => 'Tender workflows for discovery, document processing, eligibility checks, bid preparation, alerts and billing.',
                'details'     => 'Built modular workflows for TrackerHero covering tender discovery, validation, company access boundaries, document features, billing and platform operations. Added unit and architecture tests across tender, eligibility, document and billing modules.',
                'role'        => 'Full Stack Developer',
                'challenges'  => 'Designing clear company boundaries and dependable document-related workflows while maintaining test coverage across interconnected tender and billing modules.',
                'image'       => asset('images/projects/tender-platform/landing.png'),
                'src'         => null,
                'live'        => null, // restricted — internal system, no public URL
                'tags'        => ['Laravel', 'React/Inertia', 'MySQL', 'Redis', 'Testing'],
                'year'        => '2026',
                'gallery'     => [
                    asset('images/projects/tender-platform/landing.png'),
                ],
            ],
            [
                'id'          => 'venue-booking-platform',
                'title'       => 'VENUE BOOKING PLATFORM',
                'description' => 'Venue and facility booking with availability, guest bookings, QR verification, approvals, notifications and payment callbacks.',
                'details'     => 'Implemented hall and facility booking for Hijrah Group with availability checks, guest bookings, confirmation, cancellation, QR verification, role-aware admin and vendor APIs, approval workflows and multilingual translation.',
                'role'        => 'Full Stack Developer',
                'challenges'  => 'Handling overlapping availability, payment callbacks and approval states while preparing the system for shared-hosting production deployment.',
                'image'       => asset('images/projects/hall-booking-system/ss-1.png'),
                'src'         => null,
                'live'        => 'https://hijrahmall.grouphijrah.com.my/', // ← paste e-commerce URL
                'tags'        => ['Laravel', 'PHP', 'Blade', 'JavaScript', 'CHIP API'],
                'year'        => '2026',
                'gallery'     => [
                    asset('images/projects/hall-booking-system/ss-1.png'),
                ],
            ],
            [
                'id'          => 'internal-project-management-system',
                'title'       => 'INTERNAL PROJECT MANAGEMENT SYSTEM',
                'description' => 'Internal project workflows and records with full-stack CRUD, role-based permissions and a Laravel/MySQL foundation.',
                'details'     => 'Delivered an internal system for corporate project workflows and records at Hijrah Group. Built full-stack CRUD features, relational database schemas, role-based permissions and responsive interfaces using Laravel, PHP, MySQL and JavaScript.',
                'role'        => 'Full Stack Developer',
                'challenges'  => 'Designing a permission model that supported multi-role workflows while keeping everyday project operations straightforward for users.',
                'image'       => asset('images/projects/project-management-system/ss-1.png'),
                'src'         => null,
                'live'        => null,
                'tags'        => ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'RBAC'],
                'year'        => '2026',
                'gallery'     => [
                    asset('images/projects/project-management-system/ss-1.png'),
                    asset('images/projects/project-management-system/ss-2.png'),
                ],
            ],
        ];

        $experiences = [
            [
                'role'    => 'FULL STACK DEVELOPER',
                'company' => 'TRACKERHERO / K-YOUTH PROGRAM',
                'period'  => 'JUL 2026 — NOV 2026',
                'bullets' => [
                    'Delivered end-to-end features for a modular Laravel platform covering company access, device monitoring, incidents, live streams, approvals, verification and subscriptions.',
                    'Built Laravel modules, React/Inertia interfaces, migrations, APIs, queues, events and automated tests.',
                    'Implemented device limits, feature gating, incident monitoring and subscription administration.',
                    'Integrated and tested MediaMTX, ONVIF and RTSP device protocols with real hardware.',
                ],
            ],
            [
                'role'    => 'IT & SALES CONSULTANT (FULL STACK DEV)',
                'company' => 'HIJRAH GROUP // ON-SITE',
                'period'  => 'JAN 2026 — MAR 2026',
                'bullets' => [
                    'Developed and enhanced full stack web applications using Laravel with frontend, backend, and MySQL integration.',
                    'Implemented role-based access control (RBAC) for enterprise-level permission management.',
                    'Integrated multilingual support and payment gateway into production systems.',
                    'Delivered UI/UX improvements and collaborated with the team via GitHub.',
                ],
            ],
            [
                'role'    => 'IT INTERN (FULL STACK DEVELOPER)',
                'company' => 'HIJRAH GROUP // ON-SITE',
                'period'  => 'AUG 2025 — JAN 2026',
                'bullets' => [
                    'Developed and enhanced web-based management systems using Laravel and MySQL.',
                    'Implemented frontend features using HTML, CSS, JavaScript, and Bootstrap.',
                    'Designed database schemas and handled CRUD operations for real users.',
                    'Collaborated with the team using Git/GitHub and deployed systems to production.',
                ],
            ],
        ];

        $skills = [
            'LANGUAGES'                => ['PHP', 'JavaScript', 'SQL', 'Java', 'C#', 'HTML5', 'CSS3'],
            'FRAMEWORKS'               => ['Laravel', 'React', 'Inertia.js', 'Tailwind CSS', 'Bootstrap', 'Blade', 'Vite', 'Unity'],
            'DATABASES'                => ['MySQL', 'MariaDB', 'SQLite', 'Redis', 'Firebase Realtime DB', 'Microsoft Access'],
            'ENGINEERING'              => ['REST APIs', 'MVC', 'CRUD', 'RBAC', 'Authentication', 'i18n', 'Webhooks', 'Queues', 'Automated Testing'],
            'TOOLS & INTEGRATIONS'     => ['Git', 'GitHub', 'Docker Compose', 'Composer', 'npm', 'PHPUnit', 'Pest', 'CHIP', 'MediaMTX', 'ONVIF', 'RTSP'],
        ];

        $education = [
            [
                'degree' => 'Bachelor of Software Engineering (Multimedia System Development) with Honours',
                'school' => 'Universiti Kebangsaan Malaysia (UKM), Bangi, Selangor',
                'period' => 'AUG 2022 — 2026',
            ],
            [
                'degree' => 'Foundation in Computer Science',
                'school' => 'Kolej Matrikulasi Selangor',
                'period' => 'AUG 2020 — JUN 2022',
            ],
        ];

        return view('welcome', compact('projects', 'experiences', 'skills', 'education'));
    }

    public function contact(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'    => ['required', 'string', 'max:100'],
            'email'   => ['required', 'email', 'max:150'],
            'message' => ['required', 'string', 'max:2000'],
        ]);

        Mail::to('hazimshah69@gmail.com')->send(
            new ContactMail(
                senderName: $validated['name'],
                senderEmail: $validated['email'],
                senderMessage: $validated['message'],
            )
        );

        return response()->json(['status' => 'ok']);
    }
}
