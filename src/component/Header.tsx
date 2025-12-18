import React from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLOR } from '../constants/color';


interface HeaderProps {
    onSearchChange?: (text: string) => void;
    onNotificationPress?: () => void;
    navigation?: any;
    onShowLocationModal?: () => void;
    heading: string;
}

const Header: React.FC<HeaderProps> = ({
    heading
}) => {



    return (
        <>
            <View style={styles.headerContainer}>
                <View style={styles.header}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.username}>{heading}</Text>
                    </View>

                    <TouchableOpacity
                        activeOpacity={0.7}
                        style={styles.notificationButton}
                    >
                        <Icon name="notifications-outline" size={24} color="#fff" />
                        <View style={styles.notificationBadge} />
                    </TouchableOpacity>
                </View>

                <View style={styles.searchContainer}>
                    <Icon name="search-outline" size={20} color="#999" />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search"
                        placeholderTextColor="#999"
                    />
                </View>
            </View>
            
        </>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        backgroundColor: COLOR.primary,
        paddingTop: Platform.OS === 'ios' ? 40 : 20,
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        zIndex: 1000,
    },
    header: {
        paddingVertical: 10,
        paddingHorizontal: 5,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    username: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
        maxWidth: 280,
        paddingVertical: 4,
    },
    locationText: {
        color: '#fff',
        marginLeft: 6,
        fontSize: 14,
        flex: 1,
        flexWrap: 'wrap',
    },
    locationLoader: {
        marginRight: 6,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 12,
        marginTop: 8,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    },
    searchInput: {
        marginLeft: 10,
        flex: 1,
        fontSize: 14,
        color: '#333',
        padding: 0,
    },
    notificationButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    notificationBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#ef4444',
    },
    modalContainer: {
        flex: 1,
        backgroundColor: '#fff',
    },
    modalHeader: {
        paddingTop: Platform.OS == "ios" ? 80 : 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    closeButton: {
        padding: 4,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    modalSearchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        paddingVertical: 12,
        paddingHorizontal: 16,
        margin: 16,
        borderRadius: 12,
    },
    modalSearchInput: {
        marginLeft: 10,
        flex: 1,
        fontSize: 16,
        color: '#333',
        padding: 0,
    },
    clearButton: {
        padding: 4,
        marginLeft: 8,
    },
    currentLocationButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 20,
        marginHorizontal: 16,
        marginBottom: 16,
        backgroundColor: '#f0f9ff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLOR.primary,
    },
    currentLocationText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLOR.primary,
        marginLeft: 12,
    },
    modalList: {
        flex: 1,
    },
    modalListContent: {
        paddingHorizontal: 16,
    },
    modalDropdownItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    predictionIcon: {
        marginRight: 12,
    },
    predictionTextContainer: {
        flex: 1,
    },
    predictionMainText: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
        marginBottom: 4,
    },
    predictionSecondaryText: {
        fontSize: 14,
        color: '#999',
    },
    modalLoading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#666',
    },
    modalEmpty: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    modalEmptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginTop: 16,
    },
    modalEmptySubText: {
        fontSize: 14,
        color: '#999',
        marginTop: 8,
        textAlign: 'center',
    },
});

export default Header;