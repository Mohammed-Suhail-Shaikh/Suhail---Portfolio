import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaEye, FaTrash, FaCheck, FaReply, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import axios from 'axios';

const DashboardContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const DashboardTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin-bottom: 2rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.colors.background};
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadows.small};
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ContactsTable = styled.div`
  background: ${({ theme }) => theme.colors.background};
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.small};
`;

const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 120px 100px;
  gap: 1rem;
  padding: 1rem;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr 120px 100px;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  align-items: center;
  
  &:hover {
    background: ${({ theme }) => theme.colors.backgroundSecondary};
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

const StatusBadge = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  text-transform: uppercase;
  
  ${({ status, theme }) => {
    switch (status) {
      case 'unread':
        return `
          background: #fff3cd;
          color: #856404;
        `;
      case 'read':
        return `
          background: #d1ecf1;
          color: #0c5460;
        `;
      case 'replied':
        return `
          background: #d4edda;
          color: #155724;
        `;
      default:
        return `
          background: ${theme.colors.backgroundSecondary};
          color: ${theme.colors.textSecondary};
        `;
    }
  }}
`;

const ActionButton = styled.button`
  background: ${({ variant, theme }) => 
    variant === 'delete' ? '#dc3545' : 
    variant === 'view' ? theme.colors.primary : 
    theme.colors.secondary
  };
  color: ${({ theme }) => theme.colors.textInverse};
  border: none;
  padding: 0.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: ${({ theme }) => theme.colors.background};
  padding: 2rem;
  border-radius: 12px;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const ModalTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textSecondary};
  
  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const ContactDetail = styled.div`
  margin-bottom: 1rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const DetailLabel = styled.div`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 0.25rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const DetailValue = styled.div`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.5;
`;

const AdminDashboard = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/contact');
      if (response.data.success) {
        setContacts(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    setUpdating(true);
    try {
      const response = await axios.put(`http://localhost:5000/api/contact/${id}/status`, {
        status: newStatus
      });
      
      if (response.data.success) {
        setContacts(contacts.map(contact => 
          contact._id === id 
            ? { ...contact, status: newStatus }
            : contact
        ));
      }
    } catch (error) {
      console.error('Error updating status:', error);
    } finally {
      setUpdating(false);
    }
  };

  const deleteContact = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        const response = await axios.delete(`http://localhost:5000/api/contact/${id}`);
        if (response.data.success) {
          setContacts(contacts.filter(contact => contact._id !== id));
        }
      } catch (error) {
        console.error('Error deleting contact:', error);
      }
    }
  };

  const viewContact = (contact) => {
    setSelectedContact(contact);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedContact(null);
  };

  const getStats = () => {
    const total = contacts.length;
    const unread = contacts.filter(c => c.status === 'unread').length;
    const read = contacts.filter(c => c.status === 'read').length;
    const replied = contacts.filter(c => c.status === 'replied').length;
    
    return { total, unread, read, replied };
  };

  const stats = getStats();

  if (loading) {
    return (
      <DashboardContainer>
        <DashboardTitle>Loading...</DashboardTitle>
      </DashboardContainer>
    );
  }

  return (
    <DashboardContainer>
      <DashboardTitle>Contact Form Submissions</DashboardTitle>
      
      <StatsGrid>
        <StatCard>
          <StatNumber>{stats.total}</StatNumber>
          <StatLabel>Total Messages</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{stats.unread}</StatNumber>
          <StatLabel>Unread</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{stats.read}</StatNumber>
          <StatLabel>Read</StatLabel>
        </StatCard>
        <StatCard>
          <StatNumber>{stats.replied}</StatNumber>
          <StatLabel>Replied</StatLabel>
        </StatCard>
      </StatsGrid>

      <ContactsTable>
        <TableHeader>
          <div>Name</div>
          <div>Email</div>
          <div>Subject</div>
          <div>Status</div>
          <div>Actions</div>
          <div>Date</div>
        </TableHeader>
        
        {contacts.map((contact) => (
          <TableRow key={contact._id}>
            <div>{contact.name}</div>
            <div>{contact.email}</div>
            <div>{contact.subject}</div>
            <div>
              <StatusBadge status={contact.status}>
                {contact.status}
              </StatusBadge>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <ActionButton
                variant="view"
                onClick={() => viewContact(contact)}
                title="View Details"
              >
                <FaEye />
              </ActionButton>
              <ActionButton
                variant="delete"
                onClick={() => deleteContact(contact._id)}
                title="Delete"
              >
                <FaTrash />
              </ActionButton>
            </div>
            <div>
              {new Date(contact.createdAt).toLocaleDateString()}
            </div>
          </TableRow>
        ))}
      </ContactsTable>

      {showModal && selectedContact && (
        <Modal onClick={closeModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>Contact Details</ModalTitle>
              <CloseButton onClick={closeModal}>&times;</CloseButton>
            </ModalHeader>
            
            <ContactDetail>
              <DetailLabel>Name</DetailLabel>
              <DetailValue>{selectedContact.name}</DetailValue>
            </ContactDetail>
            
            <ContactDetail>
              <DetailLabel>Email</DetailLabel>
              <DetailValue>{selectedContact.email}</DetailValue>
            </ContactDetail>
            
            <ContactDetail>
              <DetailLabel>Subject</DetailLabel>
              <DetailValue>{selectedContact.subject}</DetailValue>
            </ContactDetail>
            
            <ContactDetail>
              <DetailLabel>Message</DetailLabel>
              <DetailValue>{selectedContact.message}</DetailValue>
            </ContactDetail>
            
            <ContactDetail>
              <DetailLabel>Status</DetailLabel>
              <DetailValue>
                <StatusBadge status={selectedContact.status}>
                  {selectedContact.status}
                </StatusBadge>
              </DetailValue>
            </ContactDetail>
            
            <ContactDetail>
              <DetailLabel>Received</DetailLabel>
              <DetailValue>
                {new Date(selectedContact.createdAt).toLocaleString()}
              </DetailValue>
            </ContactDetail>
            
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
              <ActionButton
                variant="view"
                onClick={() => updateStatus(selectedContact._id, 'read')}
                disabled={updating || selectedContact.status === 'read'}
              >
                <FaCheck /> Mark as Read
              </ActionButton>
              
              <ActionButton
                variant="view"
                onClick={() => updateStatus(selectedContact._id, 'replied')}
                disabled={updating || selectedContact.status === 'replied'}
              >
                <FaReply /> Mark as Replied
              </ActionButton>
            </div>
          </ModalContent>
        </Modal>
      )}
    </DashboardContainer>
  );
};

export default AdminDashboard;
