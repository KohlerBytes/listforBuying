import React, { useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet, SafeAreaView, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // For phone icon

// Hardcoded simulated data (increased to 10 contacts)
const contacts = [
  {
    id: '1',
    name: 'João Silva',
    phone: '(11) 99999-1234',
    profilePic: 'https://randomuser.me/api/portraits/men/1.jpg',
  },
  {
    id: '2',
    name: 'Maria Oliveira',
    phone: '(21) 98888-5678',
    profilePic: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
  {
    id: '3',
    name: 'Pedro Santos',
    phone: '(31) 97777-9012',
    profilePic: 'https://randomuser.me/api/portraits/men/3.jpg',
  },
  {
    id: '4',
    name: 'Ana Costa',
    phone: '(41) 96666-3456',
    profilePic: 'https://randomuser.me/api/portraits/women/4.jpg',
  },
  {
    id: '5',
    name: 'Lucas Pereira',
    phone: '(51) 95555-7890',
    profilePic: 'https://randomuser.me/api/portraits/men/5.jpg',
  },
  {
    id: '6',
    name: 'Clara Mendes',
    phone: '(61) 94444-1234',
    profilePic: 'https://randomuser.me/api/portraits/women/6.jpg',
  },
  {
    id: '7',
    name: 'Rafael Almeida',
    phone: '(71) 93333-5678',
    profilePic: 'https://randomuser.me/api/portraits/men/7.jpg',
  },
  {
    id: '8',
    name: 'Fernanda Lima',
    phone: '(81) 92222-9012',
    profilePic: 'https://randomuser.me/api/portraits/women/8.jpg',
  },
  {
    id: '9',
    name: 'Gabriel Souza',
    phone: '(91) 91111-3456',
    profilePic: 'https://randomuser.me/api/portraits/men/9.jpg',
  },
  {
    id: '10',
    name: 'Isabela Rocha',
    phone: '(85) 90000-7890',
    profilePic: 'https://randomuser.me/api/portraits/women/10.jpg',
  },
];

// Hardcoded phone owner data
const phoneOwner = {
  name: 'Seu Nome',
  phone: '(11) 91234-5678',
};

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter contacts based on search query
  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderContact = ({ item }) => (
    <View style={styles.contactItem}>
      <Image source={{ uri: item.profilePic }} style={styles.profilePic} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.phoneContainer}>
          <Ionicons name="call-outline" size={16} color="gray" />
          <Text style={styles.phone}>{item.phone}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Lista Telefônica</Text>

      {/* Phone Owner Section */}
      <View style={styles.ownerContainer}>
        <Text style={styles.ownerTitle}>Dono do Celular</Text>
        <View style={styles.ownerInfo}>
          <Ionicons name="person-circle-outline" size={40} color="#007AFF" />
          <View style={styles.ownerDetails}>
            <Text style={styles.ownerName}>{phoneOwner.name}</Text>
            <View style={styles.phoneContainer}>
              <Ionicons name="call-outline" size={16} color="gray" />
              <Text style={styles.ownerPhone}>{phoneOwner.phone}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="gray" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Pesquisar contatos..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Contact List */}
      <FlatList
        data={filteredContacts}
        renderItem={renderContact}
        keyExtractor={(item) => item.id}
        style={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum contato encontrado</Text>}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  ownerContainer: {
    backgroundColor: 'white',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    alignItems: 'center', // Center horizontally
  },
  ownerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 10,
  },
  ownerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Center horizontally
  },
  ownerDetails: {
    marginLeft: 10,
    alignItems: 'center', // Center text
  },
  ownerName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  ownerPhone: {
    fontSize: 14,
    color: 'gray',
    marginLeft: 5,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 10,
    marginVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 10,
    marginBottom: 10,
  },
  list: {
    paddingHorizontal: 10,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  phone: {
    fontSize: 14,
    color: 'gray',
    marginLeft: 5,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: 'gray',
    marginTop: 20,
  },
});

export default App;