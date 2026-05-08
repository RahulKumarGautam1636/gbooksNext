// @ts-nocheck
'use client';
import { useEffect, useState } from 'react';
import { X, MapPin, User, Upload, Trash2, ZoomIn, Circle } from 'lucide-react';
import { AutoComplete, Card_5, useFetch, VenoImage } from '../utils';
import { baseUrl } from '@/constants';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { Link } from '@/lib/router';
import { setModal, setPrescription } from '@/store/slices/slices';
import { useListFetch } from './addMember';
import { toast } from 'react-toastify';
import { Alert } from '../alerts';

export default function PrescriptionUpload() {
    const [file, setFile] = useState({});
    const [imgURL, setImgURL] = useState('');
    const compCode = useSelector((i: RootState) => i.compCode);
    const isLoggedIn = useSelector((i: RootState) => i.isLoggedIn);
    const userInfo = useSelector((i: RootState) => i.user);
    const selectedMember = useSelector((i: RootState) => i.members.selectedMember);
    const [progress, setProgress] = useState({ isComplete: false, currentProgress: 0 });
    const prescription = useSelector((i: RootState) => i.appData.prescription)
    const prescOnly = useSelector((i: RootState) => i.modals.PRESC.data?.prescriptionSelectionOnly);
    const genderData = useFetch(`${baseUrl}/api/Values/Get`, compCode)[0];
    const statesList = useFetch(`${baseUrl}/api/Values/Get?id=1`, compCode)[0];
    const dispatch = useDispatch();

    // useEffect(() => {						
    //     window.renderVenoBox();
    // },[prescription.file?.src])

    function handleChange(event) {
        let target = event.target.files[0];
        var url = URL.createObjectURL(target);
        setFile(target);     
        setImgURL(url);
    }

    function handleSubmit(event) {
        event.preventDefault()      
        if (!file.name) return alert('Please select a file.');
        let sizeInKB = file.size / 1024;
        if (sizeInKB > 5000) {
            alert('Please select a file less than 5mb in size.');
            setFile({}); 
            setImgURL('');
            return; 
        }
        // if (patient.docName.trim().length < 3) return alert('Please Select or Enter a valid Doctor Name.')
        const verifiedMemberId = checkMember() ? patient.memberId : 0;
        dispatch(setPrescription({ 
            patient: { ...patient, memberId: verifiedMemberId }, 
            file: { name: file.name, src: imgURL, extn: '.' + (file.name).split('.').pop() }
        }));
        
        setFile({});
        setImgURL('');
        dispatch(setModal({ name: 'PRESC', state: false }));
        toast(<Alert variant="info" title="Added Successfully" message="Your prescription is added successfully." />, { autoClose: 2000 })
    } 
    
    const checkMember = () => {
        const selected = JSON.stringify({
            name: selectedMember.MemberName, 
            phone: selectedMember.Mobile, 
            gender: { CodeId: selectedMember.Gender, GenderDesc: selectedMember.GenderDesc }, 
            age: String(selectedMember.Age),
            memberId: selectedMember.MemberId,
            address: selectedMember.Address,
            city: selectedMember.City,
            pinCode: selectedMember.Pin,
            state: { CodeId: selectedMember.State, Description: selectedMember.StateDesc },
            userId: 0,            // Putting userId zero instead of selectedMember.UserId, just for easy comparison.
            docName: '',
            docAddress: '',
            docPartyCode: 0,
        })
        const currPatient = JSON.stringify({
            ...patient,
            userId: 0,
            docName: '',
            docAddress: '',
            docPartyCode: 0,
        })       
        return selected === currPatient;
    }
    
    const initMember = { 
        name: '', 
        phone: '', 
        gender: { CodeId: '', GenderDesc: '' }, 
        age: '', 
        memberId: 0,
        address: '',
        city: '',
        pinCode: '',
        state: {Description: 'West Bengal', CodeId: 3},
        userId: 0,
        docName: '', 
        docAddress: '', 
        docPartyCode: 0
    }

    const [patient, setPatient] = useState(initMember);
    const [defaultMember, setDefaultMember] = useState(true);

    useEffect(() => {
        if (prescription.patient.name) {
            setPatient(pre => ({ 
                name: prescription.patient.name, 
                phone: prescription.patient.phone, 
                gender: { CodeId: prescription.patient.gender.CodeId, GenderDesc: prescription.patient.gender.GenderDesc }, 
                age: String(prescription.patient.age),
                memberId: prescription.patient.memberId,
                address: prescription.patient.address,
                city: prescription.patient.city,
                pinCode: prescription.patient.pinCode,
                state: { CodeId: prescription.patient.state.CodeId, Description: prescription.patient.state.Description },
                userId: prescription.patient.UserId,
                docName: prescription.patient.docName,
                docAddress: prescription.patient.docAddress,
                docPartyCode: prescription.patient.docPartyCode,
            }))
        } else {
            if (!defaultMember) return;
            if (!selectedMember.MemberId) return;
            // setDefaultMember(false);                            // control when to set by default. there are some case where we don't want it.
            setPatient(pre => ({ 
                name: selectedMember.MemberName, 
                phone: selectedMember.Mobile, 
                gender: { CodeId: selectedMember.Gender, GenderDesc: selectedMember.GenderDesc }, 
                age: String(selectedMember.Age),
                memberId: selectedMember.MemberId,
                address: selectedMember.Address,
                city: selectedMember.City,
                pinCode: selectedMember.Pin,
                state: { CodeId: selectedMember.State, Description: selectedMember.StateDesc },
                userId: selectedMember.UserId,              // UserId is already set to be zero for members exept parent.
                docName: prescription.patient.docName,
                docAddress: prescription.patient.docAddress,
                docPartyCode: prescription.patient.docPartyCode,
            }))
        }					

    },[selectedMember, prescription.patient])

    const handlePatient = (e) => {
        const  { name, value } = e.target;
        if (prescription.file?.src) dispatch(setPrescription({ file: { name: '', uri: '', type: '', fileType: '', extn: '' } }));
        if (name === 'gender') {
            let currGender = genderData.find(i => i.CodeId == value);
            return setPatient(pre => ({ ...pre, gender: { CodeId: currGender.CodeId, GenderDesc: currGender.Description }}));
        } else if (name === 'state') {
            let currState = statesList.find(i => i.CodeId == value);
            return setPatient(pre => ({ ...pre, state: { CodeId: currState.CodeId, Description: currState.Description }}));
        } else if (name === 'docName') {
          setPatient(pre => ({...pre, docName: value, docPartyCode: 0 }));
        }
        setPatient(pre => ({ ...pre, [name]: value}));           
    }

    const selectAnother = () => {
      dispatch(setPrescription({ patient: { docName: '', docAddress: '', docPartyCode: 0 }, file: { name: '', uri: '', type: '', fileType: '', extn: '' } }));
      setDefaultMember(true);
      dispatch(setModal({ name: 'MEMBERS', state: true }))
    }

    const resetForm = () => {
      setDefaultMember(false);
      dispatch(setPrescription({ patient: { docName: '', docAddress: '', docPartyCode: 0 }, file: { name: '', uri: '', type: '', fileType: '', extn: '' } })); 
      setPatient(initMember); 
    }

    const clearUploadedImage = () => {
      setDefaultMember(false);
      dispatch(setPrescription({ patient: { docName: '', docAddress: '', docPartyCode: 0 }, file: { name: '', uri: '', type: '', fileType: '', extn: '' } }));
    }

  // NEW DOCTOR ADDING WORK

  const [refOpen, setRefOpen, refList, setRefList] = useListFetch(`${baseUrl}/api/Values/Get?CID=${compCode}&type=DOCT&Specialist=0&prefixText=${patient.docName}`, compCode, patient.docName);
  
  const selectDoctor = (i: any) => {
    setPatient(pre => ({...pre, docName: i.Name, docAddress: i.Address || '', docPartyCode: i.PartyCode || 0 }));
  }

  return (
    // <div className="">
      <div className={`${prescOnly ? 'max-w-[30rem]' : 'max-w-5xl'} mx-auto bg-white lg:rounded-lg shadow-lg overflow-hidden`}>
        <div className="flex items-center justify-between p-4 border-b border-gray-300">
          <div className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-blue-500" />
            <h1 className="text-xl font-semibold text-gray-800">Upload Prescription</h1>
          </div>
          <button onClick={() => dispatch(setModal({ name: 'PRESC', state: false }))} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col md:flex-row" onSubmit={handleSubmit}>
          {prescOnly ? null : <div className='p-4 bg-gray-50 border-r border-gray-200 flex-1'>
            <h2 className="text-base font-semibold text-gray-800 mb-3">Patient Details.</h2>
            
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="Patient Name" onChange={handlePatient} required name='name' value={patient.name} autoComplete='true' className="px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <input type="text" placeholder="Phone Number" onChange={handlePatient} required name='phone' value={patient.phone} autoComplete='true' maxLength={10} className="px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input type="text" placeholder="Age" onChange={handlePatient} required name='age' value={patient.age} autoComplete='true' maxLength={2} className="px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <select name="gender" value={patient.gender.CodeId} onChange={handlePatient} required tabIndex={1} className="px-3 py-1.5 text-sm border border-gray-300 rounded text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" autoComplete='true'>
                    <option value="">- Gender -</option>
                    {genderData.map(item => (<option key={item.CodeId} value={item.CodeId}>{item.Description}</option>))}
                </select>
              </div>

              <input type="text" placeholder="Address" onChange={handlePatient} required name='address' value={patient.address} autoComplete='true' className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />

              <div className="grid grid-cols-3 gap-3">
                <input type="text" placeholder="City" onChange={handlePatient} required name='city' value={patient.city} autoComplete='true' className="px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <select name="state" value={patient.state.CodeId} onChange={handlePatient} required tabIndex={1} className="px-3 py-1.5 text-sm border border-gray-300 rounded text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" autoComplete='true'>
                    <option value="">- State -</option>
                    {statesList.map(item => (<option key={item.CodeId} value={item.CodeId}>{item.Description}</option>))}
                </select>
                <input type="text" placeholder="Pin Code" onChange={handlePatient} required name='pinCode' value={patient.pinCode} autoComplete='true' maxLength={6} className="px-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className='flex justify-between items-center mt-1.5'>
                <button onClick={resetForm} className='text-blue-500 cursor-pointer border-b-2 border-blue-500 flex gap-3 items-center text-md'>
                  <X className="w-3 h-3" /> Clear All
                </button>
                {isLoggedIn && <h6 onClick={selectAnother} className='text-blue-500 cursor-pointer border-b-2 border-blue-500 text-md'>
                  Select Another Patient
                </h6>}
              </div>
            </div>
          </div>}

          <div className='p-4 flex-1'>
            <h2 className="text-base font-semibold text-gray-800 mb-3">Doctor Details.</h2>
            
            <div className="space-y-3">
              <div className='flex gap-4 relative'>
                <div className="relative">
                  <User className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Doctor Name" onChange={handlePatient} required name='docName' value={patient.docName} onBlur={() => setTimeout(() => {setRefOpen(false)}, 1000)} autoComplete='true' className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                {refOpen && <AutoComplete name='search-results' customClass='absolute top-full left-0 bg-white rounded-2xl shadow-1 p-1.5' ulClasses={'!max-h-[18rem]'} list={refList.data} isLoading={refList.loading} setActive={setRefOpen} cardClick={(i: any) => selectDoctor(i)} children={<Card_5 />} keyName={''} styles={{zIndex: 1111}} variant={2} />}

                <div className="relative">
                  <MapPin className="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input type="text" placeholder="Address" onChange={handlePatient} required name='docAddress' value={patient.docAddress} autoComplete='true' className="w-full pl-8 pr-3 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <div className="mt-6">
                {!prescription.file?.name ? <>
                    <p className="text-sm text-gray-700 font-medium mb-3">Please select clean and valid image of prescription.</p>
                    <div>
                        {imgURL ? 
                        <div className="flex gap-4 py-4">
                            <div className="img-preview relative">
                                <Trash2 size={24} className="p-1 rounded-full bg-white outline outline-gray-200 absolute top-1.5 left-1.5 text-rose-500 cursor-pointer" onClick={() => {setFile({}); setImgURL('')}} />
                                {
                                    (file.name).split('.').pop() === 'pdf' ?
                                        <>
                                            <embed src={imgURL} className="hidden lg:block" />
                                            <div className="flex items-center rounded-lg p-3 lg:hidden" style={{height: '7em', background: '#e7e7e7', padding: '1em', border: '1px solid #cdcdcd'}}>No Preview Available</div>
                                        </>
                                    :
                                    <VenoImage href={imgURL}>
                                      <img className='max-h-[7rem]' src={imgURL} alt="Uploaded content"/>
                                    </VenoImage>
                                }
                            </div>
                            <h5 className='text-sm text-nowrap'>{file.name}</h5>
                        </div>
                        :
                        <div className="border-2 border-dashed border-yellow-400 rounded-lg p-6 text-center bg-slate-100">
                            <label htmlFor="img-input" className="cursor-pointer">
                                <div className="flex flex-col items-center gap-2">
                                <Upload className="w-10 h-10 text-blue-400" />
                                <span className="text-sm text-gray-600">click to select</span>
                                </div>
                            </label>
                        </div>}
                        <input type="file" className="hidden" onChange={handleChange} accept="image/png, image/jpeg, image/jpg, application/pdf, .doc, .docx" name="image" id="img-input"/>
                    </div>
                    <button type="button" onClick={handleSubmit} className="mt-2 ml-auto block bg-gradient-to-r to-secondary-500 from-primary-600 text-white px-7 py-2.5 rounded-md text-sm font-semibold shadow-sm">
                        {(progress.currentProgress === 0 || progress.currentProgress === 100) ? 'Upload File' : 'Uploading...'}
                    </button>
                </>
                :
                <>
                    <h5 className='text-sm text-gray-700 font-medium mb-3'>Your uploaded prescription.</h5>
                    <div>
                        <div className="flex gap-4 py-4">
                            <div className="img-preview relative">
                                <div className="zoom-img">
                                    <ZoomIn size={24} className="p-1 bg-white outline outline-gray-200 rounded-full absolute top-1.5 left-1.5 text-blue-500 pointer-events-none" />
                                </div>
                                <Trash2 size={24} className="p-1 bg-white outline outline-gray-200 rounded-full absolute top-1.5 right-1.5 text-rose-500 cursor-pointer" onClick={clearUploadedImage} />
                                {
                                    prescription.file?.extn === '.pdf' ?
                                        <>
                                            <embed src={prescription.file?.src} className="hidden lg:block" />
                                            <div className="flex items-center rounded-lg p-3 lg:hidden" style={{height: '8em', background: '#e7e7e7', padding: '1em', border: '1px solid #cdcdcd'}}>No Preview Available</div>
                                        </>
                                    :
                                    <VenoImage href={prescription.file?.src}>
                                        <img className='max-h-[7rem]' src={prescription.file?.src} alt="Uploaded content"/>
                                    </VenoImage>
                                }
                            </div>
                            <h5 className='text-sm text-nowrap'>{prescription.file?.name}</h5>
                        </div>
                    </div> 
                    <p className='text-sm text-green-600'>Your Prescription is uploaded Successfully.</p>
                    <div className="flex gap-4 justify-end mt-2">
                        {prescOnly ? null  : <Link to={'/checkout'} onClick={() => dispatch(setModal({ name: 'PRESC', state: false }))} className="bg-gradient-to-r to-secondary-500 from-primary-600 text-white px-7 py-2.5 rounded-md text-sm font-semibold shadow-sm" style={{padding: '0.8em 3em'}}>Checkout</Link>} 
                        <button onClick={() => dispatch(setModal({ name: 'PRESC', state: false }))} className="bg-gradient-to-r to-orange-500 from-red-600 text-white px-7 py-2.5 rounded-md text-sm font-semibold shadow-sm" style={{padding: '0.8em 3em'}}>Close</button> 
                    </div>
                </>}
                <div className="mt-4 p-3 bg-gray-50 rounded">
                  <p className="text-sm font-medium text-gray-700 mb-1">Ensure Clear Doctor signature & stamp</p>
                  <p className="text-sm text-gray-600">The prescription with a signature and/or stamp of the doctor is considered as valid.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    // </div>
  );
}