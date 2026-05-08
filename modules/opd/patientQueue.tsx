'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { baseUrl, BCROY_ID } from '@/constants';
import { MyModal } from '@/components/modals';
import { GridLoader } from '@/components/utils';




const PatientQueue = () => {

    const [list, setList] = useState<any[]>([]);
    const [initLoading, setInitLoading] = useState(true);
    const userInfo = useSelector((i: RootState) => i.user as Record<string, any>)
    const selectedCompany = useSelector((i: RootState) => i.companies.selected as Record<string, any>)
    const compCode = useSelector((i: RootState) => i.compCode)

    const styles = `
        div#root {
            display: none;
        }
    .header {
        text-align: center;
        color: #4a5568;
        font-size: 28px;
        font-weight: bold;
        margin-bottom: 15px;
    }

    .container {
        display: flex;
        gap: 20px;
        max-width: 1200px;
        margin: 0 auto;
    }

        .doctor-card {
            background: white;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            max-width: 22em;
            width: 100%;
            display: flex;
            flex-direction: column;
        }

    .doctor-header {
        text-align: center;
        padding: 0.25em;
        background: white;
    }

    .doctor-name {
        color: #e91e63;
        font-size: 1.25em;
        font-weight: bold;
    }

    .doctor-qualification {
        color: black;
        font-size: 0.9rem;
        font-weight: 600;
        text-transform: uppercase;
        margin: 2px 0 5px;
    }

    .tokens-row {
        display: flex;
        flex: 1;
    }

    .token {
        flex: 1;
        padding: 0.3em;
        text-align: center;
    }

    .token.current {
        background-color: #7bed9f;
    }

    .token.next {
        background-color: #ffa502;
    }

    .token-number {
        font-weight: bold;
        color: black;
        font-size: 1.25em;
        margin-bottom: 0.5em;
    }

    .token-patient {
        font-size: 1.06em;
        margin-bottom: 0.3em;
        color: black;
        font-weight: 600;
    }

    .token-mrd {
        font-size: 1em;
        color: black;
        font-weight: 600;
    }

    .buttons-row {
        display: flex;
        background: white;
        padding: 0.2em;
        gap: 0.9em;
    }

    .status-btn {
        flex: 1;
        border: none;
        border-radius: 4px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0.25em;
        gap: 0.5em;
        font-size: 1em;
    }

    .current-btn {
        background-color: transparent;
        color: #19934c;
    }

    .next-btn {
        background-color: transparent;
        color: #d18711;
    }

    .arrow-up {
        color: inherit;
        font-size: 1.1em;
        font-weight: bold;
    }

    @media (max-width: 768px) {
        .container {
            flex-direction: column;
        }
    }
    ${compCode === 'mcFqo67cOFoxCJBq9eJ97A==' && 
        `
        .doctor-card {
            font-size: 1.6rem;
        }
    `}
    `

    useEffect(() => {
        const getQueueList = async (companyCode?: string, deptId?: string | number) => {
            if (!companyCode || deptId === undefined) return;
            try {
                const res = await axios.get(`${baseUrl}/api/Values/Get?CID=${companyCode}&DID=0&DeptId=${deptId}`,
                    //  { signal: AbortSignal.timeout(15000) }
                );
                setInitLoading(false);
                if (res.status === 200) {
                    setList(res.data);
                } else if (res.status === 500) {                       // res code 500 is treated as response not error hence need to handle it manually.
                    setInitLoading(false);
                    alert('Error : 500. Something went wrong.');
                }
            } catch (err: any) {
                if (err.code === 'ERR_CANCELED') return; 
                setInitLoading(false);
                alert(err.message);
            }
        }
        var timer: any;
        const refreshQueueList = () => {
            timer = setInterval(() => {
                getQueueList(selectedCompany.EncCompanyId, selectedCompany.DeptId);
            }, 15000);
        }

        getQueueList(selectedCompany.EncCompanyId, selectedCompany.DeptId);
        refreshQueueList();

        return () => {
            clearInterval(timer);                       // clear the setInterval function to stop making further request on page unmount.
        }
    },[selectedCompany.EncCompanyId, selectedCompany.DeptId])
    
    
    const  renderQueueModal = () => {

        const queue = list.filter((i: any) => i.TokenNo);      
        // return (
        //     <main>
        //         <h3 style={{color: '#253691'}} className='text-xl'>
        //             {compCode === BCROY_ID ? 'Dr. B. C. Roy General Hospital & Maternity Home' : selectedCompany.COMPNAME}
        //         </h3>
        //         <section>
        //             {queue.map(i => (<QueueCard data={i} key={i.MPartyCode} />))}
        //             {queue.length === 0 && <div className='text-center my-5 w-100'><h2 className="mark">No Data Found.</h2></div>}
        //         </section>
        //     </main>
        // )

        if (initLoading) return <div className='spinner-container'><GridLoader classes='h-[180px] flex-1' count={4} /></div>

        return (
          <div>
            <div className="header">{compCode === BCROY_ID ? 'Dr. B. C. Roy General Hospital & Maternity Home' : selectedCompany.COMPNAME}</div>
              <div className="flex gap-4 px-4 flex-wrap">
                {queue.map((i: any) => (<QueueCard data={i} key={i.MPartyCode} />))}
                {queue.length === 0 && <div className='text-center text-4xl text-orange-600 w-full mt-12 font-bold'><h2 className="mark">No Data Found.</h2></div>}
                  {/* <div className="doctor-card">
                      <div className="doctor-header">
                          <div className="doctor-name">DR.SOUMAY SANTRA</div>
                          <div className="doctor-qualification">MBBS,MD,DIP,GERIATRIC</div>
                      </div>
                      
                      <div className="tokens-row">
                          <div className="token current">
                              <div className="token-number">251213-001</div>
                              <div className="token-patient">Rahul Dey</div>
                              <div className="token-mrd">MRD No : 300638</div>
                          </div>
                          <div className="token next">
                              <div className="token-number">251213-001</div>
                              <div className="token-patient">Rahul Dey</div>
                              <div className="token-mrd">MRD No : 300638</div>
                          </div>
                      </div>
                      
                      <div className="buttons-row">
                          <button className="status-btn current-btn">
                              <span className="arrow-up">↑</span> Current Token
                          </button>
                          <button className="status-btn next-btn">
                              <span className="arrow-up">↑</span> Next Token
                          </button>
                      </div>
                  </div> */}
              </div>
          </div>
        )
    }
    
    return (
        // <Modal className='p-0 default-global' show={true} fullscreen={true} id="queue-modal">
        //     <Modal.Body className='pt-2'>
        //         {renderQueueModal()}
        //         {initLoading ? <div className='spinner-container'><GlobalLoader/></div> : ''} create this page using vanilla js and css
        //     </Modal.Body> 
        // </Modal>
        <div>
        <style>{styles}</style>
          {/* {!initLoading ? 
            <div className='spinner-container'><GridLoader /></div> : */}
            <MyModal fullScreen isActive={true} name='BOOK_OPD' classes='p-4 bg-[#ececec]' containerClass={'w-full'} child={renderQueueModal()} />
          {/* } */}
        </div>
    )
}

export default PatientQueue;


export const QueueCard = ({ data }: any) => {
  return (
    <div className="doctor-card">
        <div className="doctor-header">
            <div className="doctor-name">{data.DoctName}</div>
            <div className="doctor-qualification">{data.Qualification}</div>
        </div>
        
        <div className="tokens-row">
            <div className="token current">
                <div className="token-number">{data.TokenNo}</div>
                <div className="token-patient">{data.Name}</div>
                <div className="token-mrd">{data.MPartyCode === '' ? '' : 'MRD No : '}{data.MPartyCode}</div>
            </div>
            <div className="token next">
                <div className="token-number">{data.TokenNo2}</div>
                <div className="token-patient">{data.Name2}</div>
                <div className="token-mrd">{data.MPartyCode2 === '' ? '' : 'MRD No : '}{data.MPartyCode2}</div>
            </div>
        </div>
        
        <div className="buttons-row">
            <button className="status-btn current-btn">
                <span className="arrow-up">↑</span> Current Token
            </button>
            <button className="status-btn next-btn">
                <span className="arrow-up">↑</span> Next Token
            </button>
        </div>
    </div>
  )
}
