# Regular Mind & Body - Mobile App

Flutter mobile application with Stacked architecture.

## Architecture

This app follows the **Stacked Architecture** pattern:

```
lib/
├── app/                    # App configuration
│   ├── app.dart           # Route & dependency registration
│   ├── app.locator.dart   # Service locator
│   └── app.router.dart    # Navigation routes
├── models/                 # Data models
├── services/              # Business logic services
├── ui/
│   ├── shared/            # Shared widgets & themes
│   └── views/             # Screen views
│       └── [view_name]/
│           ├── view.dart
│           └── viewmodel.dart
└── main.dart
```

## Key Services

- **ApiService** - HTTP client for backend communication
- **AuthService** - Authentication and user management
- **StreakService** - Streak tracking and history
- **ResetService** - Surprise reset activity management
- **OliveService** - Olive companion state
- **JournalService** - Encrypted journal entries
- **MoodService** - Mood tracking
- **SubscriptionService** - In-app purchases (RevenueCat)
- **NotificationService** - Local and push notifications

## Getting Started

```bash
# Install dependencies
flutter pub get

# Generate code (routes, locator)
flutter pub run build_runner build --delete-conflicting-outputs

# Run app
flutter run
```

## Building

```bash
# Android
flutter build apk --release

# iOS
flutter build ios --release
```

## Configuration

Update `lib/services/api_service.dart` with your backend URL:

```dart
static const String baseUrl = 'https://your-api.com/api';
```

## Dependencies

- **stacked** - MVVM architecture
- **stacked_services** - Navigation, dialog, snackbar
- **dio** - HTTP client
- **hive** - Local storage
- **flutter_secure_storage** - Encrypted storage
- **lottie** - Animations
- **purchases_flutter** - RevenueCat subscriptions
