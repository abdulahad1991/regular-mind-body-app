import 'package:purchases_flutter/purchases_flutter.dart';

class SubscriptionService {
  bool _isInitialized = false;
  CustomerInfo? _customerInfo;

  bool get isPremium => _customerInfo?.entitlements.active.containsKey('premium') ?? false;

  Future<void> init() async {
    if (_isInitialized) return;

    await Purchases.setLogLevel(LogLevel.debug);

    // Configure with your RevenueCat API key
    // await Purchases.configure(PurchasesConfiguration('your_api_key'));

    _isInitialized = true;
    await refreshCustomerInfo();
  }

  Future<void> refreshCustomerInfo() async {
    try {
      _customerInfo = await Purchases.getCustomerInfo();
    } catch (e) {
      // Handle error
    }
  }

  Future<List<Package>> getOfferings() async {
    try {
      final offerings = await Purchases.getOfferings();
      return offerings.current?.availablePackages ?? [];
    } catch (e) {
      return [];
    }
  }

  Future<bool> purchasePackage(Package package) async {
    try {
      _customerInfo = await Purchases.purchasePackage(package);
      return isPremium;
    } catch (e) {
      return false;
    }
  }

  Future<bool> restorePurchases() async {
    try {
      _customerInfo = await Purchases.restorePurchases();
      return isPremium;
    } catch (e) {
      return false;
    }
  }

  Future<void> login(String userId) async {
    try {
      final result = await Purchases.logIn(userId);
      _customerInfo = result.customerInfo;
    } catch (e) {
      // Handle error
    }
  }

  Future<void> logout() async {
    try {
      _customerInfo = await Purchases.logOut();
    } catch (e) {
      // Handle error
    }
  }
}
