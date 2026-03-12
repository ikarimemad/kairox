import 'package:connectivity_plus/connectivity_plus.dart';

class NetworkService {
  final Connectivity _connectivity = Connectivity();

  /// Checks if the device has an active internet connection
  Future<bool> hasConnection() async {
    final List<ConnectivityResult> connectivityResult = await _connectivity.checkConnectivity();
    
    // Returns true if connected to Mobile Data, WiFi, Ethernet or VPN
    return connectivityResult.contains(ConnectivityResult.mobile) || 
           connectivityResult.contains(ConnectivityResult.wifi) ||
           connectivityResult.contains(ConnectivityResult.ethernet) ||
           connectivityResult.contains(ConnectivityResult.vpn);
  }

  /// Stream to listen to network changes in real-time
  Stream<List<ConnectivityResult>> get onConnectivityChanged => _connectivity.onConnectivityChanged;
}
