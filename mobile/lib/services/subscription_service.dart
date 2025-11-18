import 'package:stacked/stacked.dart';
import 'package:purchases_flutter/purchases_flutter.dart';

class SubscriptionService with ListenableServiceMixin {
  bool _isPremium = false;
  bool get isPremium => _isPremium;

  List<Package> _availablePackages = [];
  List<Package> get availablePackages => _availablePackages;

  SubscriptionService() {
    listenToReactiveValues([_isPremium]);
  }

  Future<void> initialize() async {
    await Purchases.setLogLevel(LogLevel.debug);

    // Configure RevenueCat
    // await Purchases.configure(PurchasesConfiguration('your_api_key'));

    await checkSubscriptionStatus();
    await fetchOfferings();
  }

  Future<void> checkSubscriptionStatus() async {
    try {
      final customerInfo = await Purchases.getCustomerInfo();
      _isPremium = customerInfo.entitlements.active.containsKey('premium');
      notifyListeners();
    } catch (e) {
      _isPremium = false;
    }
  }

  Future<void> fetchOfferings() async {
    try {
      final offerings = await Purchases.getOfferings();
      if (offerings.current != null) {
        _availablePackages = offerings.current!.availablePackages;
      }
    } catch (e) {
      _availablePackages = [];
    }
  }

  Future<bool> purchasePackage(Package package) async {
    try {
      final customerInfo = await Purchases.purchasePackage(package);
      _isPremium = customerInfo.entitlements.active.containsKey('premium');
      notifyListeners();
      return _isPremium;
    } catch (e) {
      return false;
    }
  }

  Future<bool> restorePurchases() async {
    try {
      final customerInfo = await Purchases.restorePurchases();
      _isPremium = customerInfo.entitlements.active.containsKey('premium');
      notifyListeners();
      return _isPremium;
    } catch (e) {
      return false;
    }
  }
}
