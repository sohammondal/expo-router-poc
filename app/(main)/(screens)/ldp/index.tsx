import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  Dimensions,
  Platform,
  Modal,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Mock data based on the actual listing
const MOCK_DATA = {
  title: 'Binnenrotte',
  host: {
    name: 'Martijn',
    rating: 4.5,
    reviewCount: 22,
    avatar: 'https://via.placeholder.com/50',
  },
  price: 2732,
  currency: '€',
  location: {
    city: 'Rotterdam',
    neighborhood: 'Binnenrotte',
    address: 'Binnenrotte 102',
  },
  startDate: '2026-01-06',
  flexDays: 14,
  propertyType: 'Studio',
  capacity: 'Only 2 people',
  description:
    'Welcome to this modern and cozy studio located on Binnenrotte 102, right in the heart of Rotterdam. Just steps away from the iconic Markthal, lively markets, trendy cafes, and excellent restaurants, this property offers the perfect blend of comfort and convenience.',
  imageUrl:
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop',
};

export default function LDPIndex() {
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isMapModalVisible, setIsMapModalVisible] = useState(false);
  const insets = useSafeAreaInsets();

  // Mock image array (in real app, this would come from API)
  const images = [MOCK_DATA.imageUrl];

  const handleShare = () => {
    console.log('Share button pressed');
  };

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    console.log('Favorite toggled:', !isFavorited);
  };

  const handleViewMap = () => {
    setIsMapModalVisible(true);
  };

  const handleCloseMap = () => {
    setIsMapModalVisible(false);
  };

  const handleMessageLandlord = () => {
    console.log('Message landlord pressed');
  };

  const handlePrimaryCTA = () => {
    console.log('Primary CTA pressed');
  };

  const handlePreviousImage = () => {
    setCurrentImageIndex(prev => (prev > 0 ? prev - 1 : images.length - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex(prev => (prev < images.length - 1 ? prev + 1 : 0));
  };

  const screenWidth = Dimensions.get('window').width;
  const imageHeight = screenWidth * 0.75; // 3:4 aspect ratio
  const bottomPadding = Platform.select({
    web: 10,
    default: 20,
  });

  return (
    <View style={[styles.container, { backgroundColor: '#fff' }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomPadding },
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Image Carousel Section */}
        <View style={[styles.imageContainer, { height: imageHeight }]}>
          <Image
            source={{ uri: images[currentImageIndex] }}
            style={styles.mainImage}
            resizeMode="cover"
          />

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <Pressable
                style={[styles.navButton, styles.navButtonLeft]}
                onPress={handlePreviousImage}>
                <MaterialIcons name="chevron-left" size={24} color="#fff" />
              </Pressable>
              <Pressable
                style={[styles.navButton, styles.navButtonRight]}
                onPress={handleNextImage}>
                <MaterialIcons name="chevron-right" size={24} color="#fff" />
              </Pressable>
            </>
          )}

          {/* Action Buttons Overlay */}
          <View style={[styles.imageActions, {
            top: 
            Platform.select({
              web: 16,
              android: insets.top,
              ios: insets.top,
              default: 16,
            })
           }]}>
            <Pressable style={styles.actionButton} onPress={handleShare}>
              <MaterialIcons name="share" size={20} color="#fff" />
            </Pressable>
            <Pressable style={styles.actionButton} onPress={handleFavorite}>
              <MaterialIcons
                name={isFavorited ? 'favorite' : 'favorite-border'}
                size={20}
                color={isFavorited ? '#ff4444' : '#fff'}
              />
            </Pressable>
          </View>

          {/* View on Map Button */}
          <Pressable style={styles.mapButton} onPress={handleViewMap}>
            <MaterialIcons name="place" size={16} color="#0a7ea4" />
            <Text style={styles.mapButtonText}>View on map</Text>
          </Pressable>
        </View>

        {/* Header Information Section */}
        <View style={styles.headerSection}>
          <Text style={styles.title}>{MOCK_DATA.title}</Text>

          {/* Host Information */}
          <View style={styles.hostInfo}>
            <Image
              source={{ uri: MOCK_DATA.host.avatar }}
              style={styles.hostAvatar}
            />
            <View style={styles.hostDetails}>
              <Text style={styles.hostName}>{MOCK_DATA.host.name}</Text>
              <View style={styles.ratingContainer}>
                <MaterialIcons name="star" size={14} color="#FFA500" />
                <Text style={styles.rating}>
                  {MOCK_DATA.host.rating}/5 ({MOCK_DATA.host.reviewCount})
                </Text>
              </View>
            </View>
          </View>

          {/* Price Display */}
          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Get up to</Text>
            <Text style={styles.price}>
              {MOCK_DATA.currency}
              {MOCK_DATA.price.toLocaleString()}/m
            </Text>
          </View>
        </View>

        {/* Key Details Section */}
        <View style={styles.detailsSection}>
          <View style={styles.detailRow}>
            <MaterialIcons name="calendar-today" size={20} color="#666" />
            <Text style={styles.detailText}>
              Available from {new Date(MOCK_DATA.startDate).toLocaleDateString()}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="event" size={20} color="#666" />
            <Text style={styles.detailText}>
              {MOCK_DATA.flexDays} flex days
            </Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="home" size={20} color="#666" />
            <Text style={styles.detailText}>{MOCK_DATA.propertyType}</Text>
          </View>
          <View style={styles.detailRow}>
            <MaterialIcons name="people" size={20} color="#666" />
            <Text style={styles.detailText}>{MOCK_DATA.capacity}</Text>
          </View>
        </View>

        {/* Description Section */}
        <View style={styles.descriptionSection}>
          <Text
            style={styles.description}
            numberOfLines={isDescriptionExpanded ? undefined : 3}>
            {MOCK_DATA.description}
          </Text>
          <Pressable
            onPress={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
            style={styles.showMoreButton}>
            <Text style={styles.showMoreText}>
              {isDescriptionExpanded ? 'Show less' : 'Show more'}
            </Text>
          </Pressable>
        </View>

        {/* Location Section */}
        <View style={styles.locationSection}>
          <Text style={styles.sectionTitle}>Location</Text>
          <View style={styles.locationDetails}>
            <MaterialIcons name="location-on" size={20} color="#0a7ea4" />
            <View style={styles.locationTextContainer}>
              <Text style={styles.locationAddress}>
                {MOCK_DATA.location.address}
              </Text>
              <Text style={styles.locationCity}>
                {MOCK_DATA.location.neighborhood}, {MOCK_DATA.location.city}
              </Text>
            </View>
          </View>
        </View>

        {/* Action Buttons Section */}
        <View style={styles.actionsSection}>
          <Pressable
            style={styles.secondaryButton}
            onPress={handleMessageLandlord}>
            <MaterialIcons name="message" size={20} color="#0a7ea4" />
            <Text style={styles.secondaryButtonText}>Message landlord</Text>
          </Pressable>

          <Pressable style={styles.primaryButton} onPress={handlePrimaryCTA}>
            <Text style={styles.primaryButtonText}>
              I like this place, how do I rent it?
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Map Bottom Sheet Modal */}
      <Modal
        visible={isMapModalVisible}
        transparent={true}
        animationType="slide"
        statusBarTranslucent={Platform.OS === 'android'}
        onRequestClose={handleCloseMap}>
        <Pressable
          style={styles.modalOverlay}
          onPress={handleCloseMap}>
          <Pressable
            style={[
              styles.modalContent,
              {
                paddingBottom: insets.bottom,
                maxHeight: Dimensions.get('window').height * 0.8,
              },
            ]}
            onPress={e => e.stopPropagation()}>
            {/* Modal Handle */}
            <View style={styles.modalHandle} />

            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Location</Text>
              <Pressable onPress={handleCloseMap} style={styles.modalCloseButton}>
                <MaterialIcons name="close" size={24} color="#11181C" />
              </Pressable>
            </View>

            {/* Map Container */}
            <View style={styles.mapContainer}>
              <Image
                source={{
                  uri: 'https://staticmap.openstreetmap.de/staticmap.php?center=51.9225,4.4777&zoom=15&size=600x300&maptype=mapnik',
                }}
                style={styles.mapImage}
                resizeMode="cover"
              />
              {/* Map Marker */}
              <View style={styles.mapMarker}>
                <MaterialIcons name="place" size={40} color="#ff4444" />
              </View>
            </View>

            {/* Address Info */}
            <View style={styles.mapAddressContainer}>
              <Text style={styles.mapAddressText}>
                {MOCK_DATA.location.address}
              </Text>
              <Text style={styles.mapCityText}>
                {MOCK_DATA.location.neighborhood}, {MOCK_DATA.location.city}
      </Text>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    // paddingBottom handled dynamically based on platform
  },
  // Image Carousel Styles
  imageContainer: {
    width: '100%',
    position: 'relative',
    backgroundColor: '#f0f0f0',
  },
  mainImage: {
    width: '100%',
    height: '100%',
  },
  navButton: {
    position: 'absolute',
    top: '50%',
    transform: [{ translateY: -20 }],
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navButtonLeft: {
    left: 10,
  },
  navButtonRight: {
    right: 10,
  },
  imageActions: {
    position: 'absolute',
    right: 16,
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapButton: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  mapButtonText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
  // Header Section Styles
  headerSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 32,
    color: '#11181C',
    marginBottom: 16,
  },
  hostInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  hostAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
    backgroundColor: '#e0e0e0',
  },
  hostDetails: {
    flex: 1,
  },
  hostName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: '#11181C',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 14,
    color: '#666',
  },
  priceContainer: {
    marginTop: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0a7ea4',
  },
  // Details Section Styles
  detailsSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 12,
  },
  detailText: {
    fontSize: 16,
    flex: 1,
    color: '#11181C',
  },
  // Description Section Styles
  descriptionSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
    color: '#11181C',
  },
  showMoreButton: {
    marginTop: 4,
  },
  showMoreText: {
    fontSize: 16,
    color: '#0a7ea4',
  },
  // Location Section Styles
  locationSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#11181C',
    marginBottom: 12,
  },
  locationDetails: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationAddress: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: '#11181C',
  },
  locationCity: {
    fontSize: 14,
    color: '#666',
  },
  // Action Buttons Section Styles
  actionsSection: {
    padding: 20,
    gap: 12,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#0a7ea4',
    borderRadius: 8,
    gap: 8,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0a7ea4',
  },
  primaryButton: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Map Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
    ...(Platform.OS === 'android' && {
      paddingTop: 0, // Allow overlay to go behind status bar on Android
    }),
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 12,
    paddingHorizontal: 20,
    minHeight: 400,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#d0d0d0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#11181C',
  },
  modalCloseButton: {
    padding: 4,
  },
  mapContainer: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#f0f0f0',
    marginBottom: 16,
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  mapMarker: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -20 }, { translateY: -40 }],
  },
  mapAddressContainer: {
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  mapAddressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#11181C',
    marginBottom: 4,
  },
  mapCityText: {
    fontSize: 14,
    color: '#666',
  },
});

